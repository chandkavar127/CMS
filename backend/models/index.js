const sequelize = require('../config/database');
const User = require('./user');
const Attendance = require('./attendance');
const Result = require('./result');
const Timetable = require('./timetable');
const Announcement = require('./announcement');

User.hasMany(Attendance, { foreignKey: 'student_id', as: 'attendanceRecords' });
Attendance.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

User.hasMany(Result, { foreignKey: 'student_id', as: 'resultRecords' });
Result.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

module.exports = {
  sequelize,
  User,
  Attendance,
  Result,
  Timetable,
  Announcement,
};
