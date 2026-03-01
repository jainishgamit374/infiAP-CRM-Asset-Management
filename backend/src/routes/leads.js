const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { Lead, User } = require('../models');
const { authMiddleware, logAudit } = require('../middleware/auth');

// Get all leads
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, source, assignedTo, search } = req.query;
    
    const where = {};
    
    if (status) where.status = status;
    if (source) where.source = source;
    if (assignedTo) where.assignedTo = assignedTo;
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { company: { [Op.like]: `%${search}%` } }
      ];
    }

    const leads = await Lead.findAll({
      where,
      include: [{
        model: User,
        as: 'assignedUser',
        attributes: ['id', 'name', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(leads);
  } catch (error) {
    console.error('Get leads error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get lead by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id, {
      include: [{
        model: User,
        as: 'assignedUser',
        attributes: ['id', 'name', 'email']
      }]
    });

    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    res.json(lead);
  } catch (error) {
    console.error('Get lead error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create lead
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, email, phone, company, source, status, assignedTo, budget, notes, followUpDate, value } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      source: source || 'website',
      status: status || 'new',
      assignedTo,
      budget,
      notes,
      followUpDate,
      value
    });

    await logAudit(req.userId, 'LEAD_CREATED', 'lead', lead.id, { name: lead.name, company: lead.company }, req);

    const leadWithUser = await Lead.findByPk(lead.id, {
      include: [{
        model: User,
        as: 'assignedUser',
        attributes: ['id', 'name', 'email']
      }]
    });

    res.status(201).json(leadWithUser);
  } catch (error) {
    console.error('Create lead error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update lead
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);

    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    const { name, email, phone, company, source, status, assignedTo, budget, notes, followUpDate, value } = req.body;

    if (name) lead.name = name;
    if (email !== undefined) lead.email = email;
    if (phone !== undefined) lead.phone = phone;
    if (company !== undefined) lead.company = company;
    if (source) lead.source = source;
    if (status) lead.status = status;
    if (assignedTo !== undefined) lead.assignedTo = assignedTo;
    if (budget !== undefined) lead.budget = budget;
    if (notes !== undefined) lead.notes = notes;
    if (followUpDate !== undefined) lead.followUpDate = followUpDate;
    if (value !== undefined) lead.value = value;

    await lead.save();

    await logAudit(req.userId, 'LEAD_UPDATED', 'lead', lead.id, { name: lead.name }, req);

    const leadWithUser = await Lead.findByPk(lead.id, {
      include: [{
        model: User,
        as: 'assignedUser',
        attributes: ['id', 'name', 'email']
      }]
    });

    res.json(leadWithUser);
  } catch (error) {
    console.error('Update lead error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete lead
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);

    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    await lead.destroy();

    await logAudit(req.userId, 'LEAD_DELETED', 'lead', lead.id, { name: lead.name }, req);

    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    console.error('Delete lead error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get lead statistics
router.get('/stats/summary', authMiddleware, async (req, res) => {
  try {
    const totalLeads = await Lead.count();
    
    const statusCounts = await Lead.findAll({
      attributes: [
        'status',
        [Lead.sequelize.fn('COUNT', Lead.sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    const sourceCounts = await Lead.findAll({
      attributes: [
        'source',
        [Lead.sequelize.fn('COUNT', Lead.sequelize.col('source')), 'count']
      ],
      group: ['source']
    });

    const wonLeads = await Lead.findAll({
      where: { status: 'won' },
      attributes: [
        [Lead.sequelize.fn('SUM', Lead.sequelize.col('value')), 'totalValue']
      ]
    });

    res.json({
      totalLeads,
      statusCounts,
      sourceCounts,
      totalWonValue: wonLeads[0]?.dataValues?.totalValue || 0
    });
  } catch (error) {
    console.error('Get lead stats error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
