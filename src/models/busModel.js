const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const BusOwner = require('./gymOwnerModel');
const Association = require('./assocationModel');
const Station = require('./gymModel');
const Driver = require('./driverModel'); // Import the Driver model

const Bus = sequelize.define('Bus', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // licensePlate: {
  //   type: DataTypes.STRING,
  //   allowNull: false,
  // },
  // model: {
  //   type: DataTypes.STRING,
  //   allowNull: false,
  // },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  talga: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  sideNo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  level: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  // insurance: {
  //   type: DataTypes.STRING,
  //   allowNull: true,
  // },
  // Add driverId field
  // driverId: {
  //   type: DataTypes.INTEGER,
  //   allowNull: true, // Allow null if a bus does not have a driver
  //   references: {
  //     model: Driver,
  //     key: 'id'
  //   }
  // }
});

// Define associations
// Bus.belongsTo(BusOwner, { foreignKey: 'ownerId' });
Bus.belongsTo(Association, { foreignKey: 'associationId' });
Bus.belongsTo(Station,{ foreignKey:'StationId',as:'station'})
// Bus.belongsTo(Driver, { foreignKey: 'driverId', as: 'driver' }); // Associate Bus with Driver

module.exports = Bus;
