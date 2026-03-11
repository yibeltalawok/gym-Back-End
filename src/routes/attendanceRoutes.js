// routes/attendanceRoutes.js
const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

router.get('/attendances', attendanceController.getAllAttendance);
router.get('/attendances/:id', attendanceController.getAttendanceById);
router.post('/attendances', attendanceController.createAttendance);
// router.get('/attendances', attendanceController.getAttendanceByAttendedDate);
router.get('/attendance/todayAttendance', attendanceController.getTodayAttendance);
router.put('/attendances/:id', attendanceController.updateAttendance);
router.delete('/attendances/:id', attendanceController.deleteAttendance);

module.exports = router;
