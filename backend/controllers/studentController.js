const asyncHandler = require('../utils/asyncHandler');
const { Attendance, Result, Timetable, Announcement } = require('../models');

const getAttendance = asyncHandler(async (req, res) => {
  const records = await Attendance.findAll({
    where: { student_id: req.user.id },
    order: [['created_at', 'DESC']],
  });

  res.status(200).json({
    success: true,
    data: records,
  });
});

const getResults = asyncHandler(async (req, res) => {
  const records = await Result.findAll({
    where: { student_id: req.user.id },
    order: [['created_at', 'DESC']],
  });

  res.status(200).json({
    success: true,
    data: records,
  });
});

const getTimetable = asyncHandler(async (_req, res) => {
  const records = await Timetable.findAll({ order: [['id', 'ASC']] });

  res.status(200).json({
    success: true,
    data: records,
  });
});

const getAnnouncements = asyncHandler(async (_req, res) => {
  const records = await Announcement.findAll({ order: [['date', 'DESC']] });

  res.status(200).json({
    success: true,
    data: records,
  });
});

module.exports = {
  getAttendance,
  getResults,
  getTimetable,
  getAnnouncements,
};
