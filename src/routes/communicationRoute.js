// routes/communicationRoutes.js
const express = require('express');
const router = express.Router();
// const communicationController = require('../controllers/communicationController');
// getTicketBystationAndBusTalga,
//   registerMoreTicket
const { sendMessage,
      getAllMessages,
  getMessageById,
  updateMessage,
  deleteMessage,
  // createNotifications
   } = require('../controllers/communicationController');
// CRUD routes

// Routes for Communication module
router.post('/messages', sendMessage);
router.get('/messages', getAllMessages);
// router.get('/notification', createNotifications);
router.get('/messages/:id', getMessageById);
router.put('/messages/:id', updateMessage); // Added route for updating messages
router.delete('/messages/:id', deleteMessage);

module.exports = router;
