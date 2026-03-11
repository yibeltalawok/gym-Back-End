const express = require('express');
const router = express.Router();
const InstructorController = require('../controllers/instructorController');
const multer = require('multer');
const path = require('path');
// const fs = require('fs');

// Create storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Specify the parent directory for the uploads folder
    cb(null, path.join(__dirname, '..', 'uploads/instructor')); // go one level up
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // Create a unique filename
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 } // 2 MB limit
});
router.get('/instructors', InstructorController.getAllInstructors);
router.get('/instructors/:id', InstructorController.getInstructorsById);
router.post('/instructors',upload.array('file'),InstructorController.createInstructor);
// router.post('/instructors', InstructorController.createInstructor);
router.post('/instructors',InstructorController.createInstructor);
router.put('/instructors/:id',upload.array('file'),InstructorController.updateInstructor);
router.put('/instructors/active-payment/:id', InstructorController.activePaymentStatus);
router.delete('/instructors/:id', InstructorController.deleteInstructor);
// Route for Instructor login
router.post('/instructors/login', InstructorController.loginInstructor);
module.exports = router;


