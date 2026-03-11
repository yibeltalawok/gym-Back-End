const { validationResult } = require('express-validator');
const GymExercise = require('../models/gymExerciseModel');
const createGymExercise = async (req, res) => {
        let photoPath="";
         let x=req.body.file;
        // console.log("reached here===",req.files)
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
  const { gymExerciseName, gymId, cost, type, description } = req.body;
  // const photoPath = req.file ? req.file.path : null;
  try {
    const gymExercise = await GymExercise.create({
      gymExerciseName,
      gymId,
      cost,
      type,
      description,
      file: photoPath,
    });
    res.status(201).json({ message: 'Gym exercise created successfully!', data: gymExercise });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get all routes
const getAllGymExercise = async (req, res) => {
  try {
     const routes = await GymExercise.findAll({});
    const formattedRoutes = routes.map((route) => {
      if (!route.cost) {
        route.cost = null;
      }
     if (!route.gymExerciseName) {
        route.gymExerciseName = null;
      }
      if (!route.type) {
        route.type = null;
      }
      if (!route.description) {
        route.description = null;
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
const getGymExerciseById = async (req, res) => {
  try {
   // In getRouteById function
const route = await GymExercise.findByPk(req.params.id);
  res.status(200).json(route);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Update route by ID
const updateGymExerciseById = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const route = await GymExercise.findByPk(req.params.id);
    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }
    const {
      gymExerciseId,
      gymExerciseName,
      gymId,
      cost,
      type,
      description
    } = req.body;
    
    await route.update({
      gymExerciseId,
      gymExerciseName,
      gymId,
      cost,
      type,
      description
    });
    res.status(200).json(route);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Delete route by ID
const deleteGymExerciseById = async (req, res) => {
  try {
    const route = await GymExercise.findByPk(req.params.id);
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
  createGymExercise,
  getAllGymExercise,
  updateGymExerciseById,
  getGymExerciseById,
  deleteGymExerciseById,
};
