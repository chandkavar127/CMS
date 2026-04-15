const express = require('express');
const { getAttendance, getResults, getTimetable, getAnnouncements } = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.use(protect, authorizeRoles(ROLES.STUDENT));

router.get('/attendance', getAttendance);
router.get('/results', getResults);
router.get('/timetable', getTimetable);
router.get('/announcements', getAnnouncements);

module.exports = router;
