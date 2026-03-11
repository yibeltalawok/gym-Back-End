// controllers/employeeController.js
const User = require('../models/usersModel');
// const Station = require('../models/gymModel');
const bcrypt = require('bcrypt');
// Create User
exports.createEmployee = async (req, res, next) => {
  try {
    // Hash the password before storing it in the database
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const newUser = await User.create({ ...req.body, password: hashedPassword });
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating User:', error.message);
    next(error);
  }
};

// Get all Employees
exports.getAllEmployees = async (req, res, next) => {
  try {
    const employees = await User.findAll();
    res.json(employees);
  } catch (error) {
    console.error('Error getting Employees:', error.message);
    next(error);
  }
};

// Get User by ID
exports.getEmployeeById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const employee = await User.findByPk(id);
    if (!employee) {
      res.status(404).json({ error: 'User not found.' });
    } else {
      res.json(employee);
    }
  } catch (error) {
    console.error('Error getting User by ID:', error.message);
    next(error);
  }
};
   // Get user for each styation
  exports.getEmployeeByStationId = async (req, res) => {
        try {
          const { StationId } = req.params;
          const employee = await User.findAll({
            where: {StationId:StationId},
                    include: [
                    { model: Station, as: 'station' },
                  ]});
            if (!employee) {
               res.status(404).json({ error: 'User not found try again.' });
              }
            else {
              res.status(200).json(employee);
            }
          } catch (error) {
          console.error('Error fetching route orders for passenger:', error);
          res.status(500).json({ error: 'Internal Server Error' });
          }
        };
// Update User by ID
exports.updateEmployee = async (req, res, next) => {
  const { id } = req.params;
  try {
    const [updatedRowsCount, updatedEmployee] = await User.update(req.body, {
      where: { id },
      returning: true,
    });
    if (updatedRowsCount === 0) {
      res.status(404).json({ error: 'User not found.' });
    } else {
      res.json(updatedEmployee[0]);
    }
  } catch (error) {
    console.error('Error updating User:', error.message);
    next(error);
  }
};
// Changing user password
exports.changePassword = async (req, res, next) => {
  const { id } = req.params;
  const { oldPassword, password } = req.body;

  // Check if the new password is provided
  if (!password) {
    return res.status(400).json({ error: 'New password is required.' });
  }

  try {
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const validPassword = await bcrypt.compare(oldPassword, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [updatedRowsCount, updatedEmployee] = await User.update(
      { ...req.body, password: hashedPassword },
      {
        where: { id },
        returning: true,
      }
    );

    if (updatedRowsCount === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json(updatedEmployee[0]);
  } catch (error) {
    console.error('Error updating User:', error.message);
    next(error);
  }
};
// Delete User by ID
exports.deleteEmployee = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedRowsCount = await User.destroy({
      where: { id },
    });
    if (deletedRowsCount === 0) {
      res.status(404).json({ error: 'User not found.' });
    } else {
      res.json({ message: 'User deleted successfully.' });
    }
  } catch (error) {
    console.error('Error deleting User:', error.message);
    next(error);
  }
};
