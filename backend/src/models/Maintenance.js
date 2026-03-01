const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Maintenance = sequelize.define('Maintenance', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  assetId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'asset_id',
    references: {
      model: 'assets',
      key: 'id'
    }
  },
  maintenanceType: {
    type: DataTypes.ENUM('repair', 'service', 'upgrade', 'inspection'),
    allowNull: false,
    field: 'maintenance_type'
  },
  maintenanceDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'maintenance_date'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  vendor: {
    type: DataTypes.STRING,
    allowNull: true
  },
  nextMaintenanceDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'next_maintenance_date'
  },
  status: {
    type: DataTypes.ENUM('scheduled', 'in_progress', 'completed', 'cancelled'),
    defaultValue: 'scheduled'
  },
  performedBy: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'performed_by'
  }
}, {
  tableName: 'maintenance',
  timestamps: true,
  underscored: true
});

module.exports = Maintenance;
