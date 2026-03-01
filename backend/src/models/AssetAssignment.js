const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AssetAssignment = sequelize.define('AssetAssignment', {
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
  employeeId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'employee_id'
  },
  employeeName: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'employee_name'
  },
  employeeDepartment: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'employee_department'
  },
  assignedDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'assigned_date'
  },
  returnDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'return_date'
  },
  status: {
    type: DataTypes.ENUM('active', 'returned'),
    defaultValue: 'active'
  },
  approvalStatus: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending',
    field: 'approval_status'
  },
  approvedBy: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'approved_by'
  },
  approvedDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'approved_date'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'asset_assignments',
  timestamps: true,
  underscored: true
});

module.exports = AssetAssignment;
