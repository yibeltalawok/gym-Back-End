// routes/accidentRoutes.js
const express = require('express');
const router = express.Router();
const dateFactorController = require('../controllers/dateFactorController');

router.post('/date-factors', dateFactorController.createDateFactor);
router.get('/date-factors', dateFactorController.getAllDateFactor);
router.put('/date-factors/:id', dateFactorController.updateDateFactor);

module.exports = router;
