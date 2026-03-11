const express = require('express');
const router = express.Router();
const gymController = require('../controllers/gymController');

// CRUD routes for Gym
router.post('/gyms', gymController.createGym);
router.get('/gyms', gymController.getAllGyms);
router.get('/gyms/:id', gymController.getGymById);
router.put('/gyms/:id', gymController.updateGym);
router.delete('/gyms/:id', gymController.deleteGym);

module.exports = router;
