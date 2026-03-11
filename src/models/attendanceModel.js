// models/attendanceModel.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Instructor = require('./instructorModel');

const Attendance = sequelize.define('Attendance', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  dateAttended: {
    type: DataTypes.STRING,
    allowNull: true,
  },
    value: {
    type: DataTypes.STRING,
    allowNull: true,
  },
    lateMinutes: {
    type: DataTypes.STRING,
    allowNull: true,
  },
    fullName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
    slValue: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

// Define associations
Attendance.belongsTo(Instructor, { foreignKey: 'UserId' });
module.exports = Attendance;
