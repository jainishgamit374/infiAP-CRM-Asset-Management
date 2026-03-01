const express = require('express');
const router = express.Router();
const { Lead, Client, Asset, AssetAssignment, Maintenance, User } = require('../models');
const { authMiddleware } = require('../middleware/auth');
const { Op } = require('sequelize');

// Lead Conversion Report
router.get('/lead-conversion', authMiddleware, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const where = {};
    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const totalLeads = await Lead.count({ where });
    
    const statusCounts = await Lead.findAll({
      where,
      attributes: [
        'status',
        [Lead.sequelize.fn('COUNT', Lead.sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    const wonCount = statusCounts.find(s => s.status === 'won')?.dataValues?.count || 0;
    const lostCount = statusCounts.find(s => s.status === 'lost')?.dataValues?.count || 0;
    
    const conversionRate = totalLeads > 0 ? ((wonCount / totalLeads) * 100).toFixed(2) : 0;

    res.json({
      totalLeads,
      wonCount,
      lostCount,
      conversionRate,
      statusBreakdown: statusCounts
    });
  } catch (error) {
    console.error('Lead conversion report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Sales Performance Report
router.get('/sales-performance', authMiddleware, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const where = {};
    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const salesByUser = await Lead.findAll({
      where,
      attributes: [
        'assignedTo',
        [Lead.sequelize.fn('COUNT', Lead.sequelize.col('Lead.id')), 'totalLeads'],
        [Lead.sequelize.fn('SUM', Lead.sequelize.col('Lead.value')), 'totalValue']
      ],
      group: ['assignedTo'],
      include: [{
        model: User,
        as: 'assignedUser',
        attributes: ['name', 'email']
      }]
    });

    const wonLeads = await Lead.findAll({
      where: { ...where, status: 'won' },
      attributes: [
        'assignedTo',
        [Lead.sequelize.fn('COUNT', Lead.sequelize.col('Lead.id')), 'wonCount'],
        [Lead.sequelize.fn('SUM', Lead.sequelize.col('Lead.value')), 'wonValue']
      ],
      group: ['assignedTo']
    });

    const result = salesByUser.map(sale => {
      const won = wonLeads.find(w => w.assignedTo === sale.assignedTo);
      return {
        user: sale.assignedUser,
        totalLeads: sale.dataValues.totalLeads,
        totalValue: sale.dataValues.totalValue || 0,
        wonCount: won?.dataValues?.wonCount || 0,
        wonValue: won?.dataValues?.wonValue || 0
      };
    });

    res.json(result);
  } catch (error) {
    console.error('Sales performance report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Monthly Revenue Report
router.get('/monthly-revenue', authMiddleware, async (req, res) => {
  try {
    const { year } = req.query;
    const currentYear = year || new Date().getFullYear();

    const startDate = new Date(`${currentYear}-01-01`);
    const endDate = new Date(`${currentYear}-12-31`);

    const monthlyData = [];
    
    for (let month = 1; month <= 12; month++) {
      const monthStart = new Date(currentYear, month - 1, 1);
      const monthEnd = new Date(currentYear, month, 0);
      
      const clients = await Client.findAll({
        where: {
          status: 'active',
          createdAt: {
            [Op.between]: [monthStart, monthEnd]
          }
        },
        attributes: [
          [Client.sequelize.fn('SUM', Client.sequelize.col('contract_value')), 'totalValue']
        ]
      });

      const leads = await Lead.findAll({
        where: {
          status: 'won',
          updatedAt: {
            [Op.between]: [monthStart, monthEnd]
          }
        },
        attributes: [
          [Lead.sequelize.fn('SUM', Lead.sequelize.col('value')), 'totalValue']
        ]
      });

      monthlyData.push({
        month,
        monthName: new Date(currentYear, month - 1).toLocaleString('default', { month: 'long' }),
        clientRevenue: clients[0]?.dataValues?.totalValue || 0,
        wonLeadsValue: leads[0]?.dataValues?.totalValue || 0
      });
    }

    res.json(monthlyData);
  } catch (error) {
    console.error('Monthly revenue report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Asset Report
router.get('/assets', authMiddleware, async (req, res) => {
  try {
    const { assetType, status } = req.query;
    
    const where = {};
    if (assetType) where.assetType = assetType;
    if (status) where.status = status;

    const assets = await Asset.findAll({ where });

    const totalCount = assets.length;
    
    const typeCounts = await Asset.findAll({
      where,
      attributes: [
        'asset_type',
        [Asset.sequelize.fn('COUNT', Asset.sequelize.col('asset_type')), 'count']
      ],
      group: ['asset_type']
    });

    const statusCounts = await Asset.findAll({
      where,
      attributes: [
        'status',
        [Asset.sequelize.fn('COUNT', Asset.sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    const totalValue = assets.reduce((sum, asset) => sum + (parseFloat(asset.purchaseCost) || 0), 0);

    res.json({
      totalCount,
      totalValue,
      typeBreakdown: typeCounts,
      statusBreakdown: statusCounts
    });
  } catch (error) {
    console.error('Asset report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Asset Allocation Report
router.get('/asset-allocation', authMiddleware, async (req, res) => {
  try {
    const assignments = await AssetAssignment.findAll({
      include: [{
        model: Asset,
        as: 'asset'
      }]
    });

    const assignedCount = await Asset.count({ where: { status: 'assigned' } });
    const availableCount = await Asset.count({ where: { status: 'available' } });
    const maintenanceCount = await Asset.count({ where: { status: 'under_maintenance' } });

    // Group by employee
    const byEmployee = {};
    assignments.forEach(assignment => {
      if (assignment.status === 'active') {
        const key = assignment.employeeName || 'Unknown';
        if (!byEmployee[key]) {
          byEmployee[key] = { count: 0, assets: [] };
        }
        byEmployee[key].count++;
        byEmployee[key].assets.push(assignment.asset);
      }
    });

    res.json({
      summary: {
        assigned: assignedCount,
        available: availableCount,
        underMaintenance: maintenanceCount
      },
      byEmployee
    });
  } catch (error) {
    console.error('Asset allocation report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Maintenance Cost Report
router.get('/maintenance-cost', authMiddleware, async (req, res) => {
  try {
    const { startDate, endDate, year } = req.query;
    
    let where = {};
    if (startDate && endDate) {
      where.maintenanceDate = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    } else if (year) {
      const startDateYear = new Date(`${year}-01-01`);
      const endDateYear = new Date(`${year}-12-31`);
      where.maintenanceDate = {
        [Op.between]: [startDateYear, endDateYear]
      };
    }

    const maintenanceRecords = await Maintenance.findAll({ where });

    const totalCost = maintenanceRecords.reduce((sum, record) => sum + (parseFloat(record.cost) || 0), 0);

    const byType = await Maintenance.findAll({
      where,
      attributes: [
        'maintenanceType',
        [Maintenance.sequelize.fn('SUM', Maintenance.sequelize.col('cost')), 'totalCost'],
        [Maintenance.sequelize.fn('COUNT', Maintenance.sequelize.col('id')), 'count']
      ],
      group: ['maintenanceType']
    });

    const byMonth = {};
    maintenanceRecords.forEach(record => {
      const month = new Date(record.maintenanceDate).toLocaleString('default', { month: 'short' });
      if (!byMonth[month]) {
        byMonth[month] = 0;
      }
      byMonth[month] += parseFloat(record.cost) || 0;
    });

    res.json({
      totalCost,
      totalRecords: maintenanceRecords.length,
      byType,
      byMonth
    });
  } catch (error) {
    console.error('Maintenance cost report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Pipeline Overview
router.get('/pipeline', authMiddleware, async (req, res) => {
  try {
    const pipeline = await Lead.findAll({
      attributes: [
        'status',
        [Lead.sequelize.fn('COUNT', Lead.sequelize.col('status')), 'count'],
        [Lead.sequelize.fn('SUM', Lead.sequelize.col('value')), 'totalValue']
      ],
      group: ['status']
    });

    const totalValue = pipeline.reduce((sum, stage) => sum + (parseFloat(stage.dataValues.totalValue) || 0), 0);

    res.json({
      pipeline,
      totalValue
    });
  } catch (error) {
    console.error('Pipeline report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Target vs Achievement
router.get('/target-achievement', authMiddleware, async (req, res) => {
  try {
    const { year } = req.query;
    const currentYear = year || new Date().getFullYear();

    const wonLeads = await Lead.findAll({
      where: {
        status: 'won',
        updatedAt: {
          [Op.between]: [new Date(`${currentYear}-01-01`), new Date(`${currentYear}-12-31`)]
        }
      },
      attributes: [
        [Lead.sequelize.fn('strftime', '%m', Lead.sequelize.col('updatedAt')), 'month'],
        [Lead.sequelize.fn('SUM', Lead.sequelize.col('value')), 'value']
      ],
      group: [Lead.sequelize.fn('strftime', '%m', Lead.sequelize.col('updatedAt'))]
    });

    const monthlyAchievement = {};
    wonLeads.forEach(lead => {
      monthlyAchievement[lead.dataValues.month] = parseFloat(lead.dataValues.value) || 0;
    });

    // Generate target (example: 100000 per month)
    const monthlyTarget = 100000;
    const targetData = [];
    
    for (let month = 1; month <= 12; month++) {
      targetData.push({
        month,
        target: monthlyTarget,
        achievement: monthlyAchievement[month] || 0,
        percentage: monthlyAchievement[month] ? ((monthlyAchievement[month] / monthlyTarget) * 100).toFixed(2) : 0
      });
    }

    res.json({
      year: currentYear,
      monthlyTarget,
      months: targetData,
      totalTarget: monthlyTarget * 12,
      totalAchievement: Object.values(monthlyAchievement).reduce((a, b) => a + b, 0)
    });
  } catch (error) {
    console.error('Target achievement report error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
