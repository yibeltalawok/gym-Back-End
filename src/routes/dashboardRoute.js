// dashboardRoute.js
const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/statstics/:StationId', dashboardController.getDashboardStasticsByStation);
router.get('/today-statstics/:StationId', dashboardController.getCurrentMonthStasticsByStation);
router.get('/bus-ticket/:StationId',dashboardController.getUniqueBuseListFromTicket);
router.get('/statsticsByRoute/:StationId',dashboardController.getCurrentMonthReportByRoute);
router.get('/yesterday-statstics/:StationId', dashboardController.getLastMonthStasticsByStation);
router.get('/yearly-statstics/:StationId', dashboardController.getYearlyStatisticsByStation );
router.get('/weekly-report/:StationId',dashboardController.getWeeklyTicketOrdersByRoute);
module.exports = router;
