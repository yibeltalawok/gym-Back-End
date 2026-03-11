// routes/TerminalRoutes.js
const express = require('express');
const router = express.Router();
const TerminalController = require('../controllers/terminalController');

router.post('/terminals', TerminalController.createTerminal);
router.get('/terminals', TerminalController.getAllTerminals);
router.get('/terminal-station/:StationId', TerminalController.getRouteByStationId);
router.get('/terminals/:id', TerminalController.getTerminalById);
router.put('/terminals/:id', TerminalController.updateTerminal);
router.delete('/terminals/:id', TerminalController.deleteTerminal);
module.exports = router;
