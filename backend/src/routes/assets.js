const express = require('express');
const router = express.Router();
const { Asset, AssetAssignment, Maintenance, User } = require('../models');
const { authMiddleware, logAudit } = require('../middleware/auth');
const { Op } = require('sequelize');

// Get all assets
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { assetType, status, location, search } = req.query;
    
    const where = {};
    
    if (assetType) where.assetType = assetType;
    if (status) where.status = status;
    if (location) where.location = location;
    if (search) {
      where[Op.or] = [
        { assetTag: { [Op.like]: `%${search}%` } },
        { serialNumber: { [Op.like]: `%${search}%` } },
        { brandModel: { [Op.like]: `%${search}%` } }
      ];
    }

    const assets = await Asset.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });
    
    res.json(assets);
  } catch (error) {
    console.error('Get assets error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get asset by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id, {
      include: [
        {
          model: AssetAssignment,
          as: 'assignments',
          where: { status: 'active' },
          required: false
        },
        {
          model: Maintenance,
          as: 'maintenanceRecords',
          order: [['maintenanceDate', 'DESC']],
          limit: 10
        }
      ]
    });

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    res.json(asset);
  } catch (error) {
    console.error('Get asset error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create asset
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { assetType, assetTag, serialNumber, brandModel, vendorName, purchaseDate, purchaseCost, warrantyExpiry, amcDetails, amcExpiry, location, floor, status, description, specifications } = req.body;

    if (!assetType || !assetTag) {
      return res.status(400).json({ error: 'Asset type and tag are required' });
    }

    // Check if asset tag already exists
    const existingAsset = await Asset.findOne({ where: { assetTag } });
    if (existingAsset) {
      return res.status(400).json({ error: 'Asset tag already exists' });
    }

    const asset = await Asset.create({
      assetType,
      assetTag,
      serialNumber,
      brandModel,
      vendorName,
      purchaseDate,
      purchaseCost,
      warrantyExpiry,
      amcDetails,
      amcExpiry,
      location,
      floor,
      status: status || 'available',
      description,
      specifications
    });

    await logAudit(req.userId, 'ASSET_CREATED', 'asset', asset.id, { assetTag: asset.assetTag, assetType: asset.assetType }, req);

    res.status(201).json(asset);
  } catch (error) {
    console.error('Create asset error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update asset
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id);

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    const { assetType, assetTag, serialNumber, brandModel, vendorName, purchaseDate, purchaseCost, warrantyExpiry, amcDetails, amcExpiry, location, floor, status, description, specifications } = req.body;

    if (assetType) asset.assetType = assetType;
    if (assetTag && assetTag !== asset.assetTag) {
      // Check if new asset tag already exists
      const existingAsset = await Asset.findOne({ where: { assetTag } });
      if (existingAsset && existingAsset.id !== asset.id) {
        return res.status(400).json({ error: 'Asset tag already exists' });
      }
      asset.assetTag = assetTag;
    }
    if (serialNumber !== undefined) asset.serialNumber = serialNumber;
    if (brandModel !== undefined) asset.brandModel = brandModel;
    if (vendorName !== undefined) asset.vendorName = vendorName;
    if (purchaseDate !== undefined) asset.purchaseDate = purchaseDate;
    if (purchaseCost !== undefined) asset.purchaseCost = purchaseCost;
    if (warrantyExpiry !== undefined) asset.warrantyExpiry = warrantyExpiry;
    if (amcDetails !== undefined) asset.amcDetails = amcDetails;
    if (amcExpiry !== undefined) asset.amcExpiry = amcExpiry;
    if (location !== undefined) asset.location = location;
    if (floor !== undefined) asset.floor = floor;
    if (status) asset.status = status;
    if (description !== undefined) asset.description = description;
    if (specifications !== undefined) asset.specifications = specifications;

    await asset.save();

    await logAudit(req.userId, 'ASSET_UPDATED', 'asset', asset.id, { assetTag: asset.assetTag }, req);

    res.json(asset);
  } catch (error) {
    console.error('Update asset error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete asset
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id);

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    // Check if asset is assigned
    const activeAssignment = await AssetAssignment.findOne({
      where: { assetId: asset.id, status: 'active' }
    });

    if (activeAssignment) {
      return res.status(400).json({ error: 'Cannot delete asset with active assignment' });
    }

    await asset.destroy();

    await logAudit(req.userId, 'ASSET_DELETED', 'asset', asset.id, { assetTag: asset.assetTag }, req);

    res.json({ message: 'Asset deleted successfully' });
  } catch (error) {
    console.error('Delete asset error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Assign asset to employee
router.post('/:id/assign', authMiddleware, async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id);

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    if (asset.status === 'assigned') {
      return res.status(400).json({ error: 'Asset is already assigned' });
    }

    const { employeeId, employeeName, employeeDepartment, notes } = req.body;

    if (!employeeName) {
      return res.status(400).json({ error: 'Employee name is required' });
    }

    const assignment = await AssetAssignment.create({
      assetId: asset.id,
      employeeId,
      employeeName,
      employeeDepartment,
      assignedDate: new Date(),
      status: 'active',
      approvalStatus: 'pending',
      notes
    });

    asset.status = 'assigned';
    await asset.save();

    await logAudit(req.userId, 'ASSET_ASSIGNED', 'asset', asset.id, { assetTag: asset.assetTag, employeeName }, req);

    res.status(201).json(assignment);
  } catch (error) {
    console.error('Assign asset error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Return asset
router.post('/:id/return', authMiddleware, async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id);

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    const activeAssignment = await AssetAssignment.findOne({
      where: { assetId: asset.id, status: 'active' }
    });

    if (!activeAssignment) {
      return res.status(400).json({ error: 'No active assignment found' });
    }

    activeAssignment.status = 'returned';
    activeAssignment.returnDate = new Date();
    await activeAssignment.save();

    asset.status = 'available';
    await asset.save();

    await logAudit(req.userId, 'ASSET_RETURNED', 'asset', asset.id, { assetTag: asset.assetTag }, req);

    res.json({ message: 'Asset returned successfully', assignment: activeAssignment });
  } catch (error) {
    console.error('Return asset error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Approve assignment
router.post('/assignments/:id/approve', authMiddleware, async (req, res) => {
  try {
    const assignment = await AssetAssignment.findByPk(req.params.id);

    if (!assignment) {
      return res.status(404).json({ error: 'Assignment not found' });
    }

    assignment.approvalStatus = 'approved';
    assignment.approvedBy = req.userId;
    assignment.approvedDate = new Date();
    await assignment.save();

    await logAudit(req.userId, 'ASSIGNMENT_APPROVED', 'assetAssignment', assignment.id, { assetId: assignment.assetId }, req);

    res.json(assignment);
  } catch (error) {
    console.error('Approve assignment error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get asset assignments
router.get('/assignments', authMiddleware, async (req, res) => {
  try {
    const { status, assetId } = req.query;
    
    const where = {};
    if (status) where.status = status;
    if (assetId) where.assetId = assetId;

    const assignments = await AssetAssignment.findAll({
      where,
      include: [{
        model: Asset,
        as: 'asset',
        attributes: ['id', 'assetTag', 'assetType', 'brandModel']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(assignments);
  } catch (error) {
    console.error('Get assignments error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add maintenance record
router.post('/:id/maintenance', authMiddleware, async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id);

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    const { maintenanceType, maintenanceDate, description, cost, vendor, nextMaintenanceDate, performedBy, status } = req.body;

    if (!maintenanceType || !maintenanceDate) {
      return res.status(400).json({ error: 'Maintenance type and date are required' });
    }

    const maintenance = await Maintenance.create({
      assetId: asset.id,
      maintenanceType,
      maintenanceDate,
      description,
      cost,
      vendor,
      nextMaintenanceDate,
      performedBy,
      status: status || 'completed'
    });

    // Update asset status if under maintenance
    if (maintenance.status === 'in_progress' || maintenance.status === 'scheduled') {
      asset.status = 'under_maintenance';
      await asset.save();
    }

    await logAudit(req.userId, 'MAINTENANCE_ADDED', 'maintenance', maintenance.id, { assetId: asset.id, maintenanceType }, req);

    res.status(201).json(maintenance);
  } catch (error) {
    console.error('Add maintenance error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get maintenance records
router.get('/maintenance', authMiddleware, async (req, res) => {
  try {
    const { assetId, status } = req.query;
    
    const where = {};
    if (assetId) where.assetId = assetId;
    if (status) where.status = status;

    const maintenance = await Maintenance.findAll({
      where,
      include: [{
        model: Asset,
        as: 'asset',
        attributes: ['id', 'assetTag', 'assetType', 'brandModel']
      }],
      order: [['maintenanceDate', 'DESC']]
    });

    res.json(maintenance);
  } catch (error) {
    console.error('Get maintenance error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get assets with expiring warranty
router.get('/expiring-warranty', authMiddleware, async (req, res) => {
  try {
    const { days } = req.query;
    const daysAhead = parseInt(days) || 30;
    
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysAhead);

    const assets = await Asset.findAll({
      where: {
        warrantyExpiry: {
          [Op.lte]: futureDate,
          [Op.gte]: new Date()
        },
        status: { [Op.ne]: 'retired' }
      },
      order: [['warrantyExpiry', 'ASC']]
    });

    res.json(assets);
  } catch (error) {
    console.error('Get expiring warranty error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get assets with expiring AMC
router.get('/expiring-amc', authMiddleware, async (req, res) => {
  try {
    const { days } = req.query;
    const daysAhead = parseInt(days) || 30;
    
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysAhead);

    const assets = await Asset.findAll({
      where: {
        amcExpiry: {
          [Op.lte]: futureDate,
          [Op.gte]: new Date()
        },
        status: { [Op.ne]: 'retired' }
      },
      order: [['amcExpiry', 'ASC']]
    });

    res.json(assets);
  } catch (error) {
    console.error('Get expiring AMC error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
