// models/ticketModel.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./usersModel');
const Station = require('./gymModel');
const Bus = require('./busModel');
const Route = require('./terminalModel');
const BusAssignation = require('./busAssignationModel');
const Ticket = sequelize.define('Ticket', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
    capacity: {
    type: DataTypes.STRING,
    allowNull: true
  },
    busType: {
    type: DataTypes.STRING,
    allowNull: false
  },
    talga: {
    type: DataTypes.STRING,
    allowNull: false
  },
  seatNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  uniqueNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  fullName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  gender: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phoneNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  reservationDate: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  assignationDate: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  servicePayment:{
    type:DataTypes.STRING,
    allowNull:true
  },
  cost:{
    type:DataTypes.STRING,
    allowNull:true
  }
});
// Define associations
Ticket.belongsTo(BusAssignation, { foreignKey: 'assignId', as: 'assignedBus' });
Ticket.belongsTo(Station,{ foreignKey:'StationId',as:'station'})
Ticket.belongsTo(Route,{foreignKey:'routeId',as:'route'});
Ticket.belongsTo(User);
Ticket.belongsTo(Bus);
module.exports = Ticket;