const Schedule = require('../models/scheduleModel');

// Create a new schedule
exports.createSchedule = async (req, res, next) => {
  try {
    const newSchedule = await Schedule.create(req.body);
    res.status(201).json({ success: true, message: 'Schedule created successfully', data: newSchedule });
  } catch (error) {
    console.error('Error creating Schedule:', error);
    next(error);
  }
};
// Get all schedules
exports.getAllSchedules = async (req,res,next) => {
  try {
    const schedules = await Schedule.findAll();
    res.json(schedules);
  } catch (error) {
    next(error);
  }
};

// Get schedule by ID
exports.getScheduleById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const schedule = await Schedule.findByPk(id);
    if (!Schedule) {
      res.status(404).json({ success: false, error: 'Schedule not found.' });
    } else {
      res.json( schedule );
    }
  } catch (error) {
    next(error);
  }
};

// Update schedule by ID
exports.updateSchedule = async (req, res, next) => {
  const { id } = req.params;
  try {
    const [updatedRowsCount, updatedSchedule] = await Schedule.update(req.body, {
      where: { id: id },
      returning: true,
    });
    if (updatedRowsCount === 0) {
      res.status(404).json({ success: false, error: 'Schedule not found.' });
    } else {
      res.json({ success: true, message: 'Schedule updated successfully', data: updatedSchedule[0] });
    }
  } catch (error) {
    next(error);
  }
};

// Delete schedule by ID
exports.deleteSchedule = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedRowsCount = await Schedule.destroy({
      where: { id: id },
    });
    if (deletedRowsCount === 0) {
      res.status(404).json({ success: false, error: 'Schedule not found.' });
    } else {
      res.json({ success: true, message: 'Schedule deleted successfully' });
    }
  } catch (error) {
    next(error);
  }
};
