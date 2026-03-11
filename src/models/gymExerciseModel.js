const { DataTypes } = require('sequelize');
const Gym = require('./gymModel');

const sequelize = require('../config/db');

const GymExercise = sequelize.define('GymExercises', {
    gymExerciseId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  gymExerciseName:{
  type: DataTypes.STRING,
  },
  cost: {
    type: DataTypes.STRING,
  },
  type: {
    type: DataTypes.STRING,
  },
  file: {
    type: DataTypes.STRING,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,

  },
});
GymExercise.belongsTo(Gym, { foreignKey: 'gymId' });


module.exports = GymExercise;
