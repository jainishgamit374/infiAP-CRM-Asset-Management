const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Asset = sequelize.define('Asset', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  assetType: {
    type: DataTypes.ENUM('laptop', 'desktop', 'server', 'software_license', 'networking', 'printer', 'furniture', 'other'),
    allowNull: false,
    field: 'asset_type'
  },
  assetTag: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    field: 'asset_tag'
  },
  serialNumber: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'serial_number'
  },
  brandModel: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'brand_model'
  },
  vendorName: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'vendor_name'
  },
  purchaseDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'purchase_date'
  },
  purchaseCost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    field: 'purchase_cost'
  },
  warrantyExpiry: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'warranty_expiry'
  },
  amcDetails: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'amc_details'
  },
  amcExpiry: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'amc_expiry'
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true
  },
  floor: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('available', 'assigned', 'under_maintenance', 'retired'),
    defaultValue: 'available'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  specifications: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'assets',
  timestamps: true,
  underscored: true
});

module.exports = Asset;
