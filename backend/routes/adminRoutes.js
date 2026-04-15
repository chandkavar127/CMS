const express = require('express');
const { body } = require('express-validator');
const {
  createStudent,
  createAttendance,
  createResult,
  createTimetable,
  createAnnouncement,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');
const validate = require('../middleware/validate');

const router = express.Router();

router.use(protect, authorizeRoles(ROLES.ADMIN));

router.post(
  '/student',
  [
    body('name').trim().notEmpty().withMessage('Name is required.'),
    body('email').isEmail().withMessage('Valid email is required.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
  ],
  validate,
  createStudent
);

router.post(
  '/attendance',
  [
    body('student_id').isInt({ min: 1 }).withMessage('Valid student_id is required.'),
    body('subject').trim().notEmpty().withMessage('Subject is required.'),
    body('percentage').isFloat({ min: 0, max: 100 }).withMessage('Percentage must be between 0 and 100.'),
  ],
  validate,
  createAttendance
);

router.post(
  '/result',
  [
    body('student_id').isInt({ min: 1 }).withMessage('Valid student_id is required.'),
    body('subject').trim().notEmpty().withMessage('Subject is required.'),
    body('marks').isFloat({ min: 0, max: 100 }).withMessage('Marks must be between 0 and 100.'),
  ],
  validate,
  createResult
);

router.post(
  '/timetable',
  [
    body('day').trim().notEmpty().withMessage('Day is required.'),
    body('subject').trim().notEmpty().withMessage('Subject is required.'),
    body('time').trim().notEmpty().withMessage('Time is required.'),
  ],
  validate,
  createTimetable
);

router.post(
  '/announcement',
  [
    body('title').trim().notEmpty().withMessage('Title is required.'),
    body('description').trim().notEmpty().withMessage('Description is required.'),
    body('date').isDate().withMessage('Valid date is required (YYYY-MM-DD).'),
  ],
  validate,
  createAnnouncement
);

module.exports = router;
