const express = require("express");
const bodyParser = require("body-parser");
const sequelize = require("./config/db");
require("dotenv").config();
const multer = require("multer");
const helmet = require("helmet");
const cors = require("cors");
const Queue = require('bull'); // Add Bull for job queue
const cron = require('node-cron');
const app = express();
const path = require('path');

// Middleware setup
app.use(cors());
const PORT = process.env.PORT || 7000;
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// app.use('/uploads', express.static(path.join(__dirname, 'uploads', 'inventory')));
// app.use('/uploads', express.static(path.join(__dirname, 'uploads', 'gym-exercise')));

// Security middleware
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "trusted-scripts.com"],
    },
  })
);
app.use(helmet());

// Create a job queue
const notificationsQueue = new Queue('notifications', { redis: { host: '127.0.0.1', port: 6379 } });
// Import your createNotifications function
const createNotifications = require('./controllers/notificationController');
// Process the job
notificationsQueue.process(async (job) => {
    await createNotifications();
});
// Schedule a job to run daily at 8 AM
cron.schedule('0 8 * * *', async () => {
    console.log('Scheduling a job for notifications...');
    await notificationsQueue.add({}); // Add a job to the queue
});

// Routes import
const gymOwnerRoutes = require("./routes/gymOwnerRoutes");
const gymRoutes = require("./routes/gymRoute");
const usersRoutes = require("./routes/userRoute");
const communicationRoute = require("./routes/communicationRoute");
const notificationRoutes = require("./routes/notificationRoute");
const gymInventoryRoute = require("./routes/gymInventoryRoute");
const gymExerciseRoute = require("./routes/gymExerciseRoute");
const scheduleRoutes = require("./routes/scheduleRoute");
// const trainerRoutes = require("./routes/trainerRoute");
const instructorRoutes = require("./routes/insructorRoute");
const feedbackRoutes = require("./routes/feedbackRoute");
const attendanceRoutes = require("./routes/attendanceRoutes");
const authRoutes = require("./routes/loginRoute");
const resetPassword = require("./routes/resetPasswordRouter");

app.use("/api", gymOwnerRoutes);
app.use("/api", gymRoutes);
app.use("/api", gymInventoryRoute);
app.use('/api', gymExerciseRoute);
app.use("/api", scheduleRoutes);
app.use("/api", usersRoutes);
app.use("/api", communicationRoute);
app.use("/api", notificationRoutes);
app.use("/api", instructorRoutes);
app.use("/api", feedbackRoutes);
app.use("/api", attendanceRoutes);
app.use("/api", authRoutes);
app.use("/api", resetPassword);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({ error: `Internal Server Error: ${err.message}` });
});

// Sync database and start server
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});

// Handle process termination gracefully
process.on("SIGINT", () => {
  console.log("Closing server...");
  process.exit(0);
});

















