const express = require('express');
const router = express.Router();
const gymOwnerController = require('../controllers/gymOwnerController');
const { validationResult } = require('express-validator');

// Validate GymOwner data
validateGymOwner = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
// Create a new GymOwner
router.post('/gym-owners', validateGymOwner, gymOwnerController.createGymOwner);
// Get all GymOwners
router.get('/gym-owners', gymOwnerController.getAllGymOwners);
// Get GymOwner by ID
router.get('/gym-owners/:id', gymOwnerController.getGymOwnerById);
// Update GymOwner by ID
router.put('/gym-owners/:id', validateGymOwner, gymOwnerController.updateGymOwner);
// Delete GymOwner by ID
router.delete('/gym-owners/:id', gymOwnerController.deleteGymOwner);

module.exports = router;
