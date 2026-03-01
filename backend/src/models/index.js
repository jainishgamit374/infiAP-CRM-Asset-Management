const sequelize = require('../config/database');
const User = require('./User');
const Lead = require('./Lead');
const Client = require('./Client');
const Contact = require('./Contact');
const Asset = require('./Asset');
const AssetAssignment = require('./AssetAssignment');
const Maintenance = require('./Maintenance');
const AuditLog = require('./AuditLog');

// Define associations
User.hasMany(Lead, { foreignKey: 'assignedTo', as: 'leads' });
Lead.belongsTo(User, { foreignKey: 'assignedTo', as: 'assignedUser' });

Client.hasMany(Contact, { foreignKey: 'clientId', as: 'contacts' });
Contact.belongsTo(Client, { foreignKey: 'clientId', as: 'client' });

Asset.hasMany(AssetAssignment, { foreignKey: 'assetId', as: 'assignments' });
AssetAssignment.belongsTo(Asset, { foreignKey: 'assetId', as: 'asset' });

Asset.hasMany(Maintenance, { foreignKey: 'assetId', as: 'maintenanceRecords' });
Maintenance.belongsTo(Asset, { foreignKey: 'assetId', as: 'asset' });

User.hasMany(AuditLog, { foreignKey: 'userId', as: 'auditLogs' });
AuditLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  User,
  Lead,
  Client,
  Contact,
  Asset,
  AssetAssignment,
  Maintenance,
  AuditLog
};
