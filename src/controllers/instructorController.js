// // controllers/InstructorController.js
// const { validationResult } = require('express-validator');
const Instructor = require('../models/instructorModel');
const bcrypt = require('bcrypt');

exports.getAllInstructors = async (req, res, next) => {
  try {
    const instructors = await Instructor.findAll();
    res.json(instructors);
  } catch (error) {
    next(error);
  }
};

exports.getInstructorsById = async (req, res, next) => {
  const { id } = req.params;
  try {
    // Fetch data from the instructors table
    const instructor = await Instructor.findByPk(id);

    if (!instructor) {
      res.status(404).json({ error: 'Instructors not found.' });
      return;
    }

    // // Fetch corresponding data from the Tickets table based on passangerId
    // const tickets = await Ticket.findAll({
    //   where: { InstructorId : id }, // Adjust the field name accordingly
    // });

    // // Combine Instructor and ticket data
    // const InstructorWithData = {
    //   Instructor,
    //   tickets,
    // };
    // res.json(InstructorWithData);
   res.json(instructor);
  } catch (error) {
    next(error);
  }
};
exports.createInstructor = async (req, res, next) => {
  let photoPath="";
  let x=req.body.file;
  // console.log("reached here===",req.body)
  if(x == 'null'){
      file=''
      }
      else {
      photoPath=req.files[0]?.filename  
    }
  const {  
    name,
    phoneNumber,
    age,
    role,
    gender,
    paymentStatus,
    password,
    date 
   } = req.body;
  try {
    if (!name || !phoneNumber || !age || !role || !gender || !password ||!paymentStatus) {
      return res.status(400).json({ error: 'Missing required fields', name, phoneNumber, age, gender, password,date });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newInstructor = await Instructor.create({
         name,
         phoneNumber,
         age,
         paymentStatus,
         date,
         gender,
         role, 
         password: hashedPassword,
         file:photoPath
         });
    res.status(201).json(newInstructor);
  } catch (error) {
    next(error);
  }
};

exports.updateInstructor = async (req, res, next) => {
  const { id } = req.params;
  let photoPath="";
  let x=req.body.file;
  // console.log("reached here===",req.body)
  if(x == 'null'){
      file=''
      }
      else {
      photoPath=req.files[0]?.filename  
    }
  const {  
    name,
    phoneNumber,
    age,
    gender,
    date 
   } = req.body;
  try {
    // const baseDirectory = '/src/uploads/Instructorphoto/'; // Update this with your actual base directory path
    // const photo = req.files && req.files['photo'] ? baseDirectory + req.files['photo'][0].filename : null;
    const instructor = await Instructor.findByPk(id);
    if (!instructor) {
      res.status(404).json({ error: 'Instructor not found.' });
    } else {
      // Only include properties that you want to update
      await Instructor.update({ 
         name,
         phoneNumber,
         age,
         date,
         gender,
         file:photoPath
    },
    {
      where: {
        id: id // Specify the ID of the instructor to update
      }});
  res.json(Instructor);
    }
  } catch (error) {
    next(error);
  }
};

exports.activePaymentStatus = async (req, res, next) => {
  const { id } = req.params;
  // const {  
  //     name,
  //     phoneNumber,
  //     age,
  //     role,
  //     gender,
  //     password,
  //     date 
  //   } = req.body;
    const updateData = req.body;
     try {
    const [updatedRowsCount, updatedInstructor] = await Instructor.update(updateData, {
    where: { id }, // Ensure the correct field for the identifier
    returning: true,
    });
  if (updatedRowsCount===0) {
    // console.log("vvvv")
    res.status(404).json({ error: 'Notification not found.' });
   } 
   else {    
  res.status(200).json(updatedInstructor[0]);
    }
  } catch (error) {
    next(error);
  }
};
exports.deleteInstructor = async (req, res, next) => {
  const { id } = req.params;
  try {
    const instructor = await Instructor.findByPk(id);
    if (!instructor) {
      res.status(404).json({ error: 'instructor not found.' });
    } else {
      await instructor.destroy();
      res.status(204).send();
    }
  } catch (error) {
    next(error);
  }
};

exports.loginInstructor = async (req, res, next) => {
  const { phoneNumber, password } = req.body;
  try {
    // Find the Instructor by their phoneNumber
    const instructor = await Instructor.findOne({ where: { phoneNumber } });
    // If Instructor not found, return error
    if (!instructor) {
      return res.status(404).json({ error: 'Instructor not found' });
    }
    // Compare the provided password with the hashed password stored in the database
    const passwordMatch = await bcrypt.compare(password, instructor.password);
    // If passwords match, login successful, otherwise return error
    if (passwordMatch) {
      // You can customize the response as per your requirements
      res.status(200).json({ message: 'Login successful', instructor });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    next(error);
  }
};
