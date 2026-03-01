const express = require('express');
const router = express.Router();
const { Client, Contact, User } = require('../models');
const { authMiddleware, logAudit } = require('../middleware/auth');
const { Op } = require('sequelize');

// Get all clients
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, search } = req.query;
    
    const where = {};
    
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { companyName: { [Op.like]: `%${search}%` } },
        { gstNumber: { [Op.like]: `%${search}%` } }
      ];
    }

    const clients = await Client.findAll({
      where,
      include: [{
        model: Contact,
        as: 'contacts',
        attributes: ['id', 'name', 'email', 'phone', 'designation', 'isPrimary']
      }],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(clients);
  } catch (error) {
    console.error('Get clients error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get client by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id, {
      include: [{
        model: Contact,
        as: 'contacts'
      }]
    });

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json(client);
  } catch (error) {
    console.error('Get client error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create client
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { companyName, gstNumber, contractValue, renewalDate, billingCycle, address, city, state, pincode, website, industry, status, notes, contacts } = req.body;

    if (!companyName) {
      return res.status(400).json({ error: 'Company name is required' });
    }

    const client = await Client.create({
      companyName,
      gstNumber,
      contractValue,
      renewalDate,
      billingCycle,
      address,
      city,
      state,
      pincode,
      website,
      industry,
      status: status || 'active',
      notes
    });

    // Create contacts if provided
    if (contacts && contacts.length > 0) {
      for (const contact of contacts) {
        await Contact.create({
          clientId: client.id,
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          designation: contact.designation,
          isPrimary: contact.isPrimary || false
        });
      }
    }

    await logAudit(req.userId, 'CLIENT_CREATED', 'client', client.id, { companyName: client.companyName }, req);

    const clientWithContacts = await Client.findByPk(client.id, {
      include: [{
        model: Contact,
        as: 'contacts'
      }]
    });

    res.status(201).json(clientWithContacts);
  } catch (error) {
    console.error('Create client error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update client
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    const { companyName, gstNumber, contractValue, renewalDate, billingCycle, address, city, state, pincode, website, industry, status, notes } = req.body;

    if (companyName) client.companyName = companyName;
    if (gstNumber !== undefined) client.gstNumber = gstNumber;
    if (contractValue !== undefined) client.contractValue = contractValue;
    if (renewalDate !== undefined) client.renewalDate = renewalDate;
    if (billingCycle) client.billingCycle = billingCycle;
    if (address !== undefined) client.address = address;
    if (city !== undefined) client.city = city;
    if (state !== undefined) client.state = state;
    if (pincode !== undefined) client.pincode = pincode;
    if (website !== undefined) client.website = website;
    if (industry !== undefined) client.industry = industry;
    if (status) client.status = status;
    if (notes !== undefined) client.notes = notes;

    await client.save();

    await logAudit(req.userId, 'CLIENT_UPDATED', 'client', client.id, { companyName: client.companyName }, req);

    const clientWithContacts = await Client.findByPk(client.id, {
      include: [{
        model: Contact,
        as: 'contacts'
      }]
    });

    res.json(clientWithContacts);
  } catch (error) {
    console.error('Update client error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete client
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    // Delete associated contacts
    await Contact.destroy({ where: { clientId: client.id } });
    
    await client.destroy();

    await logAudit(req.userId, 'CLIENT_DELETED', 'client', client.id, { companyName: client.companyName }, req);

    res.json({ message: 'Client deleted successfully' });
  } catch (error) {
    console.error('Delete client error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add contact to client
router.post('/:id/contacts', authMiddleware, async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    const { name, email, phone, designation, isPrimary } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Contact name is required' });
    }

    // If this is marked as primary, unset other primary contacts
    if (isPrimary) {
      await Contact.update({ isPrimary: false }, { where: { clientId: client.id } });
    }

    const contact = await Contact.create({
      clientId: client.id,
      name,
      email,
      phone,
      designation,
      isPrimary: isPrimary || false
    });

    await logAudit(req.userId, 'CONTACT_CREATED', 'contact', contact.id, { name: contact.name, clientId: client.id }, req);

    res.status(201).json(contact);
  } catch (error) {
    console.error('Add contact error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update contact
router.put('/contacts/:contactId', authMiddleware, async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.contactId);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    const { name, email, phone, designation, isPrimary } = req.body;

    // If this is marked as primary, unset other primary contacts
    if (isPrimary) {
      await Contact.update({ isPrimary: false }, { where: { clientId: contact.clientId } });
    }

    if (name) contact.name = name;
    if (email !== undefined) contact.email = email;
    if (phone !== undefined) contact.phone = phone;
    if (designation !== undefined) contact.designation = designation;
    if (isPrimary !== undefined) contact.isPrimary = isPrimary;

    await contact.save();

    await logAudit(req.userId, 'CONTACT_UPDATED', 'contact', contact.id, { name: contact.name }, req);

    res.json(contact);
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete contact
router.delete('/contacts/:contactId', authMiddleware, async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.contactId);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    await contact.destroy();

    await logAudit(req.userId, 'CONTACT_DELETED', 'contact', contact.id, {}, req);

    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get clients with expiring contracts
router.get('/expiring-contracts', authMiddleware, async (req, res) => {
  try {
    const { days } = req.query;
    const daysAhead = parseInt(days) || 30;
    
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysAhead);

    const clients = await Client.findAll({
      where: {
        renewalDate: {
          [Op.lte]: futureDate,
          [Op.gte]: new Date()
        },
        status: 'active'
      },
      include: [{
        model: Contact,
        as: 'contacts',
        where: { isPrimary: true },
        required: false
      }],
      order: [['renewalDate', 'ASC']]
    });

    res.json(clients);
  } catch (error) {
    console.error('Get expiring contracts error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
