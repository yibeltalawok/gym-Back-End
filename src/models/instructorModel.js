const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
// const Bus = require('./busModel');

const Instructor = sequelize.define('Instructors', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phoneNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  age: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  gender: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  paymentStatus: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  file: {
    type: DataTypes.TEXT,
  },
  date: {
    type: DataTypes.STRING,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isIn: [['gymOwner', 'admin', 'staff','trainer']],
    },
  },
});
// User.belongsTo(Station,{ foreignKey:'StationId',as:'station'})

module.exports = Instructor;
