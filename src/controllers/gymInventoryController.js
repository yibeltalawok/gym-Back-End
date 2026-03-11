const { validationResult } = require('express-validator');
const GymInventory = require('../models/gymInventoryModel');
const createGymInventory = async (req, res) => {
        let photoPath="";
         let x=req.body.file;
        // console.log("reached here===",req.body)
        if(x == 'null'){
           file=''
           }
          else {
             photoPath=req.files[0]?.filename  
              }
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const {       
     gymInventoryCode,
      gymInventoryName,
      serialNumber,
      description,
      manfacturedAndType,
      brand,
      date } = req.body;
      // console.log(req.body)
  // const photoPath = req.file ? req.file.path : null;
  try {
    const gymInventory = await GymInventory.create({
      gymInventoryCode,
      gymInventoryName,
      serialNumber,
      description,
      manfacturedAndType,
      brand,
      date,
      file: photoPath,
    });
    res.status(201).json({ message: 'Gym exercise created successfully!', data: gymInventory });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// // Create a new GymInventory
// const createGymInventory = async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }
// const {
//       gymInventoryCode,
//       gymInventoryName,
//       serialNumber,
//       description,
//       image,
//       manfacturedAndType,
//       brand,
//       date
//       } = req.body;
//   const data = await GymInventory.create({
//     gymInventoryCode,
//     gymInventoryName,
//     serialNumber,
//     description,
//     image,
//     manfacturedAndType,
//     brand,
//     date
//   });
//   res.status(201).json(data);
// } catch (error) {
//   console.error(error);
//   res.status(500).json({ error: 'Internal Server Error' });
// }
// };
// Get all routes
const getAllGymInventory = async (req, res) => {
  try {
     const routes = await GymInventory.findAll({});
    const formattedRoutes = routes.map((route) => {
      if (!route.gymInventoryCode) {
        route.gymInventoryCode = null;
      }
      if (!route.gymInventoryName) {
        route.gymInventoryName = null;
      }
      if (!route.serialNumber) {
        route.serialNumber = null;
      }
      if (!route.description) {
        route.description = null;
      }
      if (!route.date) {
        route.date = null;
      }      
      return route;
    });
    res.status(200).json(formattedRoutes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error });
  }
};

// Get route by ID
const getGymInventoryById = async (req, res) => {
  try {
const route = await GymInventory.findByPk(req.params.id);
  res.status(200).json(route);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Update route by ID
const updateGymInventoryById = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const route = await GymInventory.findByPk(req.params.id);
    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }
    const {
    gymInventoryCode,
    gymInventoryName,
    serialNumber,
    description,
    image,
    manfacturedAndType,
    brand,
    date
    } = req.body;

    if (!req.body) {
      return res.status(404).json({ error: 'Data not found' });
    }
    await route.update({
    gymInventoryCode,
    gymInventoryName,
    serialNumber,
    description,
    image,
    manfacturedAndType,
    brand,
    date
    });
    res.status(200).json(route);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Delete route by ID
const deleteGymInventoryById = async (req, res) => {
  try {
    const route = await GymInventory.findByPk(req.params.id);
    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }
    await route.destroy();

    res.status(204).json();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  createGymInventory,
  getAllGymInventory,
  updateGymInventoryById,
  getGymInventoryById,
  deleteGymInventoryById,
};
