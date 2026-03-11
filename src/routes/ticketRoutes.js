const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const {
  createTicketOrder,
  getAllTicketOrders,
  getTicketOrderById,
  updateTicketOrderById,
  deleteTicketOrderById,
  getTicketOrdersByBus,
  getTicketOrdersByRoute,
  getTicketOrdersByTicketer,
  getReservedSeatNumbersByBus,
  getFreeSeatNumbersByBus,
  checkSeatReservation,
  getDailyRangeReport,
  // getTotalSPaymentByDateRange,
  getGeneralTicketOrdersByRoute,
  getTotalSPaymentByTicketer,
  getTotalSPaymentByStation,
  getTicketBystationAndBusTalga,
  registerMoreTicket
} = require('../controllers/ticketsController');
// Validation middleware for the createTicketOrder endpoint
const createTicketOrderValidation = [
  body('seatNumber').notEmpty().isString(),
  body('reservationDate').notEmpty().isISO8601(), // Added validation for reservationDate
  body('UserId').notEmpty().isNumeric(),
  body('BusId').notEmpty().isNumeric(),
  body('RouteId').notEmpty().isNumeric() // Added validation for RouteId
];

// Validation middleware for the updateTicketOrderById endpoint
const updateTicketOrderValidation = [
  param('id').notEmpty().isNumeric(),
  body('seatNumber').optional().isString(),
  body('reservationDate').optional().isISO8601(), // Added validation for reservationDate
  body('UserId').optional().isNumeric(),
  body('BusId').optional().isNumeric(),
  body('RouteId').optional().isNumeric()
];
// Routes
router.post('/ticket', createTicketOrder);
router.post('/bulk-ticket', registerMoreTicket);
router.get('/ticket', getAllTicketOrders);
router.get('/ticket/:id', param('id').isNumeric(), getTicketOrderById);
router.put('/ticket/:id', updateTicketOrderById);
router.delete('/ticket/:id', param('id').isNumeric(), deleteTicketOrderById);
router.get('/get-free', getFreeSeatNumbersByBus); // Corrected the route path
router.get('/get-reserved', getReservedSeatNumbersByBus); // Corrected the route path
router.post('/check-bus-seat-reservation', checkSeatReservation); // Changed to POST method and corrected the route path
router.get('/ticket-bus', getTicketOrdersByBus);
router.get('/ticket-talga/:StationId',getTicketBystationAndBusTalga);
router.get('/ticket-route/:StationId', getTicketOrdersByRoute);
router.get('/ticket-station', getGeneralTicketOrdersByRoute);
router.get('/ticketer-ticket/:UserId', param('UserId').isNumeric(), getTicketOrdersByTicketer);
router.get('/dailyRange-report', getDailyRangeReport);
// router.get('/daterange-spayment-report', getTotalSPaymentByDateRange);
router.get('/ticketer-spayment-report/:UserId', getTotalSPaymentByTicketer);
router.get('/station-spayment-report/:StationId', getTotalSPaymentByStation);

module.exports = router;

