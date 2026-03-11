const { Op } = require('sequelize');
const Communication = require('../models/communicationModel'); // Ensure this path is correct
const User = require('../models/usersModel'); // Ensure this path is correct
const Instructor = require('../models/instructorModel'); // Ensure this path is correct
// const Notification = require('../models/notificationModel'); // Ensure you have the Notification model

// CRUD operations for Communication
const sendMessage = async (req, res, next) => {
  try {
    const { senderId, receiverId, message } = req.body;
    const newMessage = await Communication.create({ senderId, receiverId, message });
    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Error sending message:', error);
    next(error);
  }
};
const getAllMessages = async (req, res, next) => {
  try {
    // const messages = await Communication.findAll();
    const messages = await Communication.findAll({
     include: [ { model: User,as: 'user'}, { model: Instructor,as: 'instructor'}],
    });
    // console.log(messages)
    res.json(messages);
  } catch (error) {
    next(error);
  }
};
const getMessageById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const message = await Communication.findByPk(id);
    if (!message) {
      res.status(404).json({ error: 'Message not found.' });
    } else {
      res.json(message);
    }
  } catch (error) {
    next(error);
  }
};
const updateMessage = async (req, res, next) => {
  const { id } = req.params;
  try {
    const [updatedRowsCount, updatedMessage] = await Communication.update(req.body, {
      where: { id }, // Ensure the correct field for the identifier
      returning: true,
    });
    if (updatedRowsCount === 0) {
      res.status(404).json({ error: 'Message not found.' });
    } else {
      res.json(updatedMessage[0]);
    }
  } catch (error) {
    next(error);
  }
};
const deleteMessage = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedRowsCount = await Communication.destroy({
      where: { id }, // Correct identifier
    });
    if (deletedRowsCount === 0) {
      res.status(404).json({ error: 'Message not found.' });
    } else {
      res.json({ message: 'Message deleted successfully.' });
    }
  } catch (error) {
    next(error);
  }};
// Export all functions
module.exports = {
  sendMessage,
  getAllMessages,
  getMessageById,
  updateMessage,
  deleteMessage,
};