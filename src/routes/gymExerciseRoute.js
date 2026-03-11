const express = require('express');
const multer = require('multer');
const router = express.Router();
const path = require('path');
// const fs = require('fs');

// Create storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Specify the parent directory for the uploads folder
    cb(null, path.join(__dirname, '..', 'uploads/gym-exercise')); // go one level up
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // Create a unique filename
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 } // 2 MB limit
});
// const uploadDir = path.join(__dirname, 'uploads');
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir);
// }
const {
  createGymExercise,
  getAllGymExercise,
  getGymExerciseById,
  updateGymExerciseById,
  deleteGymExerciseById,
} = require('../controllers/gymExerciseController');
const { body } = require('express-validator');

// // Define the createGymExercise function
// const createGymExerciseHere = (req, res) => {
//   // Here you can access req.files and req.body
//   console.log('Files:', req.files);
//   console.log('Body:', req.body);
//          let file="";
//          let x=req.body.file;
//         // console.log("reached here===",req.files)
//         if(x == 'null'){
//            file=''
//            }
//           else {

//              file=req.files[0].filename  
//               }
//          let fileData={ title:req.body.title,
//                         description:req.body.description,
//                         file:file
//                        }

//   // Example response
//   res.status(200).json({ message: 'Data received successfully', files: req.files, body: req.body });
// };

router.post('/gymExercises',upload.array('file'),createGymExercise);
// router.post("/postData", upload.array("file"), PostController.createPost);
router.get('/gymExercises', getAllGymExercise);
router.get('/gymExercises/:id', getGymExerciseById);
router.put('/gymExercises/:id', updateGymExerciseById);
router.delete('/gymExercises/:id', deleteGymExerciseById);


module.exports = router;