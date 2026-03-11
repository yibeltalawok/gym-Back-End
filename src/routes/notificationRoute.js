// routes/communicationRoutes.js
const express = require('express');
const router = express.Router();
// const communicationController = require('../controllers/communicationController');
//   registerMoreTicket

const { getAllNotifications,
        getNotificationById,
        approveNotification,
        rejectNotification,
        deleteNotification,
        createNotifications
      } = require('../controllers/notificationController');
// CRUD routes
// Routes for Communication module
router.post('/notifications', createNotifications);
router.get('/notifications', getAllNotifications);
router.get('/notifications/:notificationId', getNotificationById);
router.put('/approve-notifications/:notificationId', approveNotification); 
router.put('/reject-notifications/:notificationId', rejectNotification); 
router.delete('/notifications/:notificationId', deleteNotification);

module.exports = router;
