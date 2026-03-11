// models/communicationModel.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Instructor = require('./instructorModel');

const Notification = sequelize.define('Notification', {
  notificationId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  notification: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});
Notification.belongsTo(Instructor,{ foreignKey:'userId',as:'instructor'})

module.exports = Notification;
