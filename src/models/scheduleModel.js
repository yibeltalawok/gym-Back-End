const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const GymExercise = require('./gymExerciseModel');

const Schedule = sequelize.define('Schedules', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  numberOfDayInWeek: {
    type: DataTypes.STRING,
  },
  listOfDay: {
    type: DataTypes.STRING,
  },
  frequencyGap: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  date: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});
Schedule.belongsTo(GymExercise, { foreignKey: 'gymExerciseId' });

module.exports = Schedule;
