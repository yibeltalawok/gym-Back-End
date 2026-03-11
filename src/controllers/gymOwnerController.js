const GymOwner = require('../models/gymOwnerModel');
// const Association = require('../models/assocationModel');
// Create a new GusOwner
// Create a new GusOwner
exports.createGymOwner = async (req, res, next) => {
  try {
    const newGymOwner = await GymOwner.create(req.body);
    res.status(201).json(newGymOwner);
  } catch (error) {
    console.error('Error creating GymOwner:', error);
    next(error);
  }
};


// Get all GusOwners
exports.getAllGymOwners = async (req, res, next) => {
  try {
    const gymOwners = await GymOwner.findAll({});
    res.json(gymOwners);
  } catch (error) {
    next(error);
  }
};


// Get GusOwner by ID
exports.getGymOwnerById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const gymOwner = await GymOwner.findByPk(id, {
      include: Association // Include the Association model
    });
    if (!gymOwner) {
      res.status(404).json({ error: 'GymsOwner not found.' });
    } else {
      res.json(gymOwner);
    }
  } catch (error) {
    next(error);
  }
};


// Update GusOwner by ID
exports.updateGymOwner = async (req, res, next) => {
  const { id } = req.params;
  try {
    const [updatedRowsCount, updatedGymOwner] = await GymOwner.update(req.body, {
      where: { gymOwnerId: id },
      returning: true,
    });
    if (updatedRowsCount === 0) {
      res.status(404).json({ error: 'GusOwner not found.' });
    } else {
      res.json(updatedGymOwner[0]);
    }
  } catch (error) {
    next(error);
  }
};

// Delete GusOwner by ID
exports.deleteGymOwner = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedRowsCount = await GymOwner.destroy({
      where: { gymOwnerId: id },
    });
    if (deletedRowsCount === 0) {
      res.status(404).json({ error: 'GusOwner not found.' });
    } else {
      res.json({ message: 'GusOwner deleted successfully.' });
    }
  } catch (error) {
    next(error);
  }
};
