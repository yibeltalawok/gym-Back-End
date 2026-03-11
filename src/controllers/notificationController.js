const { Op } = require('sequelize');
const Notification = require('../models/notificationModel'); // Ensure this path is correct
const Instructor = require('../models/instructorModel');
const { validationResult } = require('express-validator');

// CRUD operations for Notification
const createNotification = async (req, res, next) => {
  try {
    const { notificationId, userId, notification,date } = req.body;
    const newNotification = await Notification.create({ userId,notificationId,date,notification });
    res.status(201).json(newNotification);
  } catch (error) {
    console.error('Error sending notification:', error);
    next(error);
  }
};                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                

const getAllNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.findAll({
           include: [{ model: Instructor,as: 'instructor'},],
         });
    res.json(notifications);
  } catch (error) {
    next(error);
  }
};
const getNotificationById = async (req, res, next) => {
  const { id } = req.params;
   try {
    const notification = await Notification.findByPk(id);
    if (!notification) {
      res.status(404).json({ error: 'Motification not found.' });
     } else {
      res.json(notification);
     }
    } catch (error) {
    next(error);
   }};

const approveNotification = async (req, res, next) => {
  const { notificationId } = req.params;
  const { id} = req.query;
   try {
    const [updatedRowsCount, updatedInstructor] = await Instructor.update(req.body, {
    where: { id }, // Ensure the correct field for the identifier
    returning: true,
    });
  if (updatedRowsCount===0) {
    // console.log("vvvv")
    res.status(404).json({ error: 'Notification not found.' });
   } 
   else {    
    const deletedRowsCount = await Notification.destroy({
         where: { notificationId },});
    if (deletedRowsCount === 0) {
        res.json(updatedInstructor[0]);
        console.log('Notification not found.');
        } 
        else {
        res.json(updatedInstructor[0]);
        console.log('Notification deleted successfully.');
      }
    }
    } catch (error) {
  next(error);
 }};
 const rejectNotification = async (req, res, next) => {
  const { notificationId } = req.params;
  const { id} = req.query;
   try {
    const [updatedRowsCount, updatedInstructor] = await Instructor.update(req.body, {
    where: { id }, // Ensure the correct field for the identifier
    returning: true,
    });
  if (updatedRowsCount===0) {
    // console.log("vvvv")
    res.status(404).json({ error: 'Notification not found.' });
   } 
   else {    
    const deletedRowsCount = await Notification.destroy({
         where: { notificationId },});
    if (deletedRowsCount === 0) {
        res.json(updatedInstructor[0]);
        console.log('Notification not found.');
        } 
        else {
        res.json(updatedInstructor[0]);
        console.log('Notification deleted successfully.');
      }
    }
    } catch (error) {
  next(error);
 }};
const deleteNotification = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedRowsCount = await Notification.destroy({
      where: { id }, // Correct identifier
    });
    if (deletedRowsCount === 0) {
      res.status(404).json({ error: 'Notification not found.' });
    } else {
      res.json({ Notification: 'Notification deleted successfully.' });
    }
  } catch (error) {
    next(error);
  }
};
// Execute notification notifications
const createNotifications = async () => {
    const today = new Date();
    const oneWeekFromNow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7); 
    try {
        const Instructors = await Instructor.findAll({where:{paymentStatus:'payed' }});
        // Loop through each Instructor
        for (const instructor of Instructors) {
            const registrationDate = new Date(instructor.date);
            const nextAnniversary = new Date(today.getFullYear(), registrationDate.getMonth() + 1, registrationDate.getDate()+1);
            // Check if the next anniversary is within a week
            if (nextAnniversary >= today && nextAnniversary <= oneWeekFromNow) {
                // Check if a notification for the current month has already been created
                const existingNotification = await Notification.findOne({
                    where: {
                        userId: instructor.id,
                        date: {
                            [Op.gte]: new Date(today.getFullYear(), today.getMonth(), 1),
                            [Op.lt]: new Date(today.getFullYear(), today.getMonth() + 1, 1)
                         }}
                       });
             const paymentDay = new Date(today.getFullYear(), today.getMonth(), registrationDate.getDate()); 
                if (!existingNotification) {
                    const notificationMessage = `your monthly payment day is on ${paymentDay.toLocaleDateString()}. Please ready to pay your monthly payment to continue next month.`; 
                    await Notification.create({ 
                        notification: notificationMessage,
                        userId: instructor.id,
                        date: today
                    });
                    console.log(`Notification created for ${instructor.name}: ${notificationMessage}`);
                } else {
                    console.log(`Notification already sent for ${instructor.name} this month.`);
                }}}
      } catch (error) {
        console.error('Error in createNotifications function:', error);
     }
  };
// Export all functions
module.exports = {
  createNotification,
  getAllNotifications,
  getNotificationById,
  approveNotification,
  rejectNotification,
  deleteNotification,
  createNotifications
};