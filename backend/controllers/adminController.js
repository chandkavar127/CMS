const bcrypt = require('bcryptjs');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/apiError');
const { User, Attendance, Result, Timetable, Announcement } = require('../models');
const { ROLES } = require('../config/constants');

const createStudent = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    throw new ApiError(409, 'Student email already exists.');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const student = await User.create({
    name,
    email,
    password: hashedPassword,
    role: ROLES.STUDENT,
  });

  res.status(201).json({
    success: true,
    message: 'Student created successfully.',
    data: {
      id: student.id,
      name: student.name,
      email: student.email,
      role: student.role,
    },
  });
});

const createAttendance = asyncHandler(async (req, res) => {
  const { student_id, subject, percentage } = req.body;

  const student = await User.findOne({ where: { id: student_id, role: ROLES.STUDENT } });
  if (!student) {
    throw new ApiError(404, 'Student not found.');
  }

  const record = await Attendance.create({ student_id, subject, percentage });

  res.status(201).json({ success: true, message: 'Attendance saved.', data: record });
});

const createResult = asyncHandler(async (req, res) => {
  const { student_id, subject, marks } = req.body;

  const student = await User.findOne({ where: { id: student_id, role: ROLES.STUDENT } });
  if (!student) {
    throw new ApiError(404, 'Student not found.');
  }

  const record = await Result.create({ student_id, subject, marks });

  res.status(201).json({ success: true, message: 'Result saved.', data: record });
});

const createTimetable = asyncHandler(async (req, res) => {
  const { day, subject, time } = req.body;

  const record = await Timetable.create({ day, subject, time });

  res.status(201).json({ success: true, message: 'Timetable entry saved.', data: record });
});

const createAnnouncement = asyncHandler(async (req, res) => {
  const { title, description, date } = req.body;

  const record = await Announcement.create({ title, description, date });

  res.status(201).json({ success: true, message: 'Announcement published.', data: record });
});

module.exports = {
  createStudent,
  createAttendance,
  createResult,
  createTimetable,
  createAnnouncement,
};
