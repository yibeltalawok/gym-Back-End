// routes/TerminalRoutes.js
const express = require('express');
const router = express.Router();
const TariffController = require('../controllers/tariffController');
router.post('/tarifs', TariffController.createTariffScale);
router.get('/tarifs', TariffController.getAllTarrifScale);
router.get('/tarifs-route-bus/:routeId', TariffController.getTariffByBusAndRoute);
router.get('/tarifs/:id', TariffController.getTariffById);
router.put('/tarifs/:id', TariffController.updateTariffScale);
router.delete('/tarifs/:id', TariffController.deleteTariff);
module.exports = router;
