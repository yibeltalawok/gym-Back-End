// models/communicationModel.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Instructor = require('./instructorModel');
const User = require('./usersModel');

const Communication = sequelize.define('Communication', {
  senderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  receiverId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});
Communication.belongsTo(Instructor, { foreignKey: 'receiverId',as:'instructor' });
Communication.belongsTo(User,{ foreignKey:'senderId',as:'user'})
module.exports = Communication;
