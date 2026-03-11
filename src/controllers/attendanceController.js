const Attendance = require('../models/attendanceModel');
const Instructor = require('../models/instructorModel');
// const Driver = require('../models/driverModel');

exports.getAllAttendance = async (req, res, next) => {
  try {
    const attendances = await Attendance.findAll({
           include: [{ model: Instructor,as: 'Instructor'},],
         });
    res.json(attendances);
  } catch (error) {
    next(error);
  }
};

exports.getAttendanceById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const attendance = await Attendance.findByPk(id, {
           include: [ { model: Instructor,as: 'Instructor'}]});
    if (!attendance) {
      res.status(404).json({ error: 'Attendance not found.' });
    } else {
      res.json(attendance);
    }
  } catch (error) {
    next(error);
  }
};

exports.getTodayAttendance = async (req, res) => {
    try {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const date = String(today.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${date}`;
      const attendance = await Route.findAll({
        where: {dateAttended:formattedDate}
                });
        if (!attendance) {
          res.status(404).json({ error: 'attendance not found try again.' });
        } else {
          res.status(200).json(true);
        }
      } catch (error) {
      console.error('Error fetching attendance of trainer:', error);
      res.status(500).json({ error: 'Internal Server Error' });
      }
     };
  // exports.getAttendanceByAttendedDate = async (req, res) => {
  //         try {
  //           const { dateAttended } = req.query;
  //           const attendance = await Route.findAll({
  //             where: {dateAttended:dateAttended}
  //                    });
  //             if (!attendance) {
  //               res.status(404).json({ error: 'attendance not found try again.' });
  //             } else {
  //               res.status(200).json(attendance);
  //             }
  //           } catch (error) {
  //           console.error('Error fetching attendance of trainer:', error);
  //           res.status(500).json({ error: 'Internal Server Error' });
  //           }
  //         };
exports.createAttendance = async (req, res, next) => {
  const {state} = req.query;
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const date = String(today.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${date}`;
    let data={dateAttended: formattedDate,
      value: state,
      lateMinutes: "0",
      slValue: "1",
      InstructorId: "",
      fullName: ""
    }
  try {
    let newAttendance=[];
       const response = await Attendance.findAll({
        where: {dateAttended:formattedDate}
       });
  if (response?.length === 0) {
     const Instructor = await Instructor.findAll({})
      for (let i = 0; i < Instructor?.length; i++) {
      data.InstructorId = Instructor[i].id;
      data.fullName = Instructor[i]?.name;
      newAttendance = await Attendance.create(data);
      //  console.log("hjjj====",newAttendance)
       }
      }
    res.status(201).json({ success: true, data: newAttendance });
      } catch (error) {
     next(error);
    }
   };
exports.updateAttendance = async (req, res, next) => {
  const { id } = req.params;
  // console.log("id===",id)
  const { InstructorId,dateAttended,value,lateMinutes,fullName,slValue } = req.body;
  try {
    let attendance = await Attendance.findByPk(id);
    if (!attendance) {
      res.status(404).json({ error: 'Attendance not found.' });
    } else {
      await attendance.update({ InstructorId,dateAttended,value,lateMinutes,fullName,slValue });
      res.json({ success: true, data: attendance });
    }
  } catch (error) {
    next(error);
  }
};

exports.deleteAttendance = async (req, res, next) => {
  const { id } = req.params;
  try {
    const attendance = await Attendance.findByPk(id);
    if (!attendance) {
      res.status(404).json({ error: 'Attendance not found.' });
    } else {
      await attendance.destroy();
      res.json({ success: true, message: 'Attendance deleted successfully.' });
    }
  } catch (error) {
    next(error);
  }
};
