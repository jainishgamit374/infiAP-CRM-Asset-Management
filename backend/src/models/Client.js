const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Client = sequelize.define('Client', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  companyName: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'company_name'
  },
  gstNumber: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'gst_number'
  },
  contractValue: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    field: 'contract_value'
  },
  renewalDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'renewal_date'
  },
  billingCycle: {
    type: DataTypes.ENUM('monthly', 'quarterly', 'half_yearly', 'yearly'),
    allowNull: true,
    field: 'billing_cycle'
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  city: {
    type: DataTypes.STRING,
    allowNull: true
  },
  state: {
    type: DataTypes.STRING,
    allowNull: true
  },
  pincode: {
    type: DataTypes.STRING,
    allowNull: true
  },
  website: {
    type: DataTypes.STRING,
    allowNull: true
  },
  industry: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'prospect'),
    defaultValue: 'active'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'clients',
  timestamps: true,
  underscored: true
});

module.exports = Client;
