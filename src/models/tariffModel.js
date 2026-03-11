// models/RouteModel.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Route = require('./terminalModel');

const Tariff = sequelize.define('Tariff', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  routeId: {
    type: DataTypes.INTEGER,
    references: {
      model: Route,
      key: 'id',
    },
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
    level: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tariffValue: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});
//Define associations
Tariff.belongsTo(Route, { foreignKey: 'routeId', as: 'route' });
module.exports = Tariff;


