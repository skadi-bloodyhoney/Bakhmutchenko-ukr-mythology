const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MythologicalObject = sequelize.define('MythologicalObject', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(180), allowNull: false },
  type: { type: DataTypes.STRING(100), allowNull: false },
  shortDescription: { type: DataTypes.STRING(500), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  imageUrl: { type: DataTypes.STRING(500), allowNull: true },
  symbols: { type: DataTypes.TEXT, allowNull: true },
  myths: { type: DataTypes.TEXT, allowNull: true },
  isPublished: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, { tableName: 'mythological_objects', timestamps: true });

module.exports = MythologicalObject;
