// routes/busAssignationRoutes.js
const express = require('express');
const router = express.Router();
const { body, query } = require('express-validator');
const busAssignationController = require('../controllers/busAssignationController');
  // Validation middleware for getRoutesByParams
const getRoutesByParamsValidation = [
    query('sourceStationId').optional().isInt(),
    query('destinationStationId').optional().isInt(),
    query('date').optional().isString(),
    body('servicePayment').optional().isString(),
  ];
// Routes for bus assignations
router.post('/assignations', busAssignationController.createBusAssignation);
router.get('/assignations', busAssignationController.getAllBusAssignations);
router.get('/limited-assignations/:StationId', busAssignationController.getAllBusAssignationsByLimit);
router.get('/assignations/:id', busAssignationController.getBusAssignationById);
router.get('/assignation-user/:employeeId', busAssignationController.getAssignedBusByUserId);
router.get('/assign-bus/:busId', busAssignationController.getAssignedBusByBusId);
router.put('/assignations/:id', busAssignationController.updateBusAssignationById);
router.delete('/assignations/:id', busAssignationController.deleteBusAssignationById);
router.get('/filter-route', getRoutesByParamsValidation,busAssignationController.getRoutesByParams);
module.exports = router;