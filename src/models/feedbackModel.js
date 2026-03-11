// feedbackModel.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); 
const Feedback = sequelize.define('Feedback', {
  phone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
   email: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  date: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  comment: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});
module.exports = Feedback;
