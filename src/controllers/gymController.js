const Gym = require('../models/gymModel');

// Create a new gym
exports.createGym = async (req, res, next) => {
  try {
    const newGym = await Gym.create(req.body);
    res.status(201).json({ success: true, message: 'Gym created successfully', data: newGym });
  } catch (error) {
    console.error('Error creating Gym:', error);
    next(error);
  }
};
// Get all gyms
exports.getAllGyms = async (req,res,next) => {
  try {
    const gyms = await Gym.findAll();
    res.json(gyms);
  } catch (error) {
    next(error);
  }
};

// Get gym by ID
exports.getGymById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const gym = await Gym.findByPk(id);
    if (!gym) {
      res.status(404).json({ success: false, error: 'Gym not found.' });
    } else {
      res.json( gym );
    }
  } catch (error) {
    next(error);
  }
};

// Update gym by ID
exports.updateGym = async (req, res, next) => {
  const { id } = req.params;
  try {
    const [updatedRowsCount, updatedGym] = await Gym.update(req.body, {
      where: { gymId: id },
      returning: true,
    });
    if (updatedRowsCount === 0) {
      res.status(404).json({ success: false, error: 'Gym not found.' });
    } else {
      res.json({ success: true, message: 'Gym updated successfully', data: updatedGym[0] });
    }
  } catch (error) {
    next(error);
  }
};

// Delete gym by ID
exports.deleteGym = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedRowsCount = await Gym.destroy({
      where: { gymId: id },
    });
    if (deletedRowsCount === 0) {
      res.status(404).json({ success: false, error: 'Gym not found.' });
    } else {
      res.json({ success: true, message: 'Gym deleted successfully' });
    }
  } catch (error) {
    next(error);
  }
};
