const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DateFactor = sequelize.define('DateFactor', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  monthNo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  monthName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  substract: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});
module.exports = DateFactor;
