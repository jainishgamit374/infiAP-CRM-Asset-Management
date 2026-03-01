const express = require('express');
const router = express.Router();
const { Lead, Client, Asset, AssetAssignment, Maintenance, User, sequelize } = require('../models');
const { authMiddleware } = require('../middleware/auth');
const { Op } = require('sequelize');

// Get dashboard overview
router.get('/overview', authMiddleware, async (req, res) => {
  try {
    // Total counts
    const totalLeads = await Lead.count();
    const totalClients = await Client.count({ where: { status: 'active' } });
    const totalAssets = await Asset.count();
    const totalUsers = await User.count({ where: { isActive: true } });

    // Leads by status
    const leadsByStatus = await Lead.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    // Assets by status
    const assetsByStatus = await Asset.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    // Recent leads
    const recentLeads = await Lead.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']],
      include: [{
        model: User,
        as: 'assignedUser',
        attributes: ['name']
      }]
    });

    // Recent clients
    const recentClients = await Client.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']]
    });

    // Expiring contracts (next 30 days)
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
    
    const expiringContracts = await Client.findAll({
      where: {
        renewalDate: {
          [Op.between]: [new Date(), thirtyDaysFromNow]
        },
        status: 'active'
      },
      attributes: ['id', 'companyName', 'renewalDate', 'contractValue']
    });

    // Expiring warranties (next 30 days)
    const expiringWarranties = await Asset.findAll({
      where: {
        warrantyExpiry: {
          [Op.between]: [new Date(), thirtyDaysFromNow]
        },
        status: { [Op.ne]: 'retired' }
      },
      attributes: ['id', 'assetTag', 'assetType', 'warrantyExpiry']
    });

    // Upcoming follow-ups
    const upcomingFollowUps = await Lead.findAll({
      where: {
        followUpDate: {
          [Op.between]: [new Date(), thirtyDaysFromNow]
        },
        status: { [Op.ne]: 'won' }
      },
      attributes: ['id', 'name', 'company', 'followUpDate'],
      limit: 5
    });

    // Monthly leads trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const leadsTrend = await Lead.findAll({
      where: {
        createdAt: { [Op.gte]: sixMonthsAgo }
      },
      attributes: [
        [sequelize.fn('strftime', '%Y-%m', sequelize.col('createdAt')), 'month'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: [sequelize.fn('strftime', '%Y-%m', sequelize.col('createdAt'))],
      order: [[sequelize.fn('strftime', '%Y-%m', sequelize.col('createdAt')), 'ASC']]
    });

    res.json({
      counts: {
        totalLeads,
        totalClients,
        totalAssets,
        totalUsers
      },
      leadsByStatus,
      assetsByStatus,
      recentLeads,
      recentClients,
      expiringContracts,
      expiringWarranties,
      upcomingFollowUps,
      leadsTrend
    });
  } catch (error) {
    console.error('Dashboard overview error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get CRM summary
router.get('/crm-summary', authMiddleware, async (req, res) => {
  try {
    const totalLeads = await Lead.count();
    const newLeads = await Lead.count({ where: { status: 'new' } });
    const contactedLeads = await Lead.count({ where: { status: 'contacted' } });
    const proposalLeads = await Lead.count({ where: { status: 'proposal_sent' } });
    const wonLeads = await Lead.count({ where: { status: 'won' } });
    const lostLeads = await Lead.count({ where: { status: 'lost' } });

    const totalClients = await Client.count({ where: { status: 'active' } });
    const activeContracts = await Client.count({ 
      where: { 
        status: 'active',
        renewalDate: { [Op.gte]: new Date() }
      }
    });

    // Calculate total pipeline value
    const pipelineValue = await Lead.findAll({
      where: {
        status: { [Op.in]: ['new', 'contacted', 'proposal_sent', 'negotiation'] }
      },
      attributes: [
        [sequelize.fn('SUM', sequelize.col('value')), 'total']
      ]
    });

    // Calculate won value this year
    const yearStart = new Date(new Date().getFullYear(), 0, 1);
    const wonValue = await Lead.findAll({
      where: {
        status: 'won',
        updatedAt: { [Op.gte]: yearStart }
      },
      attributes: [
        [sequelize.fn('SUM', sequelize.col('value')), 'total']
      ]
    });

    res.json({
      leads: {
        total: totalLeads,
        new: newLeads,
        contacted: contactedLeads,
        proposal: proposalLeads,
        won: wonLeads,
        lost: lostLeads
      },
      clients: {
        total: totalClients,
        activeContracts
      },
      values: {
        pipeline: pipelineValue[0]?.dataValues?.total || 0,
        wonThisYear: wonValue[0]?.dataValues?.total || 0
      }
    });
  } catch (error) {
    console.error('CRM summary error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get Asset summary
router.get('/asset-summary', authMiddleware, async (req, res) => {
  try {
    const totalAssets = await Asset.count();
    const availableAssets = await Asset.count({ where: { status: 'available' } });
    const assignedAssets = await Asset.count({ where: { status: 'assigned' } });
    const maintenanceAssets = await Asset.count({ where: { status: 'under_maintenance' } });

    const assetsByType = await Asset.findAll({
      attributes: [
        [sequelize.col('asset_type'), 'assetType'],
        [sequelize.fn('COUNT', sequelize.col('asset_type')), 'count']
      ],
      group: ['asset_type']
    });

    const totalValue = await Asset.findAll({
      attributes: [
        [sequelize.fn('SUM', sequelize.col('purchase_cost')), 'total']
      ]
    });

    // Active assignments
    const activeAssignments = await AssetAssignment.count({ 
      where: { status: 'active' }
    });

    // Recent maintenance
    const recentMaintenance = await Maintenance.findAll({
      limit: 5,
      order: [['maintenanceDate', 'DESC']],
      include: [{
        model: Asset,
        as: 'asset',
        attributes: ['assetTag', 'assetType']
      }]
    });

    res.json({
      total: totalAssets,
      available: availableAssets,
      assigned: assignedAssets,
      underMaintenance: maintenanceAssets,
      activeAssignments,
      assetsByType,
      totalValue: totalValue[0]?.dataValues?.total || 0,
      recentMaintenance
    });
  } catch (error) {
    console.error('Asset summary error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
