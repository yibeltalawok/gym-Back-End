const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const GymInventory = sequelize.define('GymInventories', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  gymInventoryCode: {
    type: DataTypes.STRING,
  },
  gymInventoryName: {
    type: DataTypes.STRING,
  },
  manfacturedAndType: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  brand: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  file: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  serialNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  date: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});


module.exports = GymInventory;
