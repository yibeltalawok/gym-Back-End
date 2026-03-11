const express = require('express');
const multer = require('multer');
const router = express.Router();
const path = require('path');
// const fs = require('fs');

// Create storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Specify the parent directory for the uploads folder
    cb(null, path.join(__dirname, '..', 'uploads/inventory')); // go one level up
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
  createGymInventory,
  getAllGymInventory,
  getGymInventoryById,
  updateGymInventoryById,
  deleteGymInventoryById,
} = require('../controllers/gymInventoryController');

// // Validation middleware for createRoute
// const createRouteValidation = [
//   body('sourceStationId').isInt(),
//   body('destinationStationId').isInt(),
//   // body('distance').optional().isString(),
//   body('date').optional().isString(),
//   body('cost').isString(),
//   body('estimatedTime').optional().isString(),
//   body('servicePayment').optional().isString(),
// ];

// // Validation middleware for updateRouteById
// const updateRouteValidation = [
//   param('id').isInt(),
//   body('sourceStationId').isInt(),
//   body('destinationStationId').isInt(),
//   // body('distance').optional().isString(),
//   body('date').optional().isString(),
//   body('cost').isString(),
//   body('estimatedTime').optional().isString(),
//   body('servicePayment').optional().isString(),
// ];

// // Validation middleware for getRoutesByParams
// const getRoutesByParamsValidation = [
//   query('sourceStationId').optional().isInt(),
//   query('destinationStationId').optional().isInt(),
//   query('date').optional().isString(),
//   body('servicePayment').optional().isString(),
// ];

// gymInventories
router.post('/gymInventories', upload.array('file'), createGymInventory);
router.get('/gymInventories', getAllGymInventory);
router.get('/gymInventories/:id', getGymInventoryById);
router.put('/gymInventories/:id', updateGymInventoryById);
router.delete('/gymInventories/:id', deleteGymInventoryById);

// Custom endpoint to retrieve routes based on destinationStationId, sourceStationId, and date
// router.get('/filter-route', getRoutesByParamsValidation, getRoutesByParams);

module.exports = router;
