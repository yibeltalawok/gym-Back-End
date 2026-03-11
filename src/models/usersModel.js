const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
// const Station = require('./gymModel');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  gender:{
    type: DataTypes.STRING,
    allowNull: true,
  },
  phoneNo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,

  },
  password: {
    type: DataTypes.STRING,
    allowNull: true,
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

module.exports = User;
