const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Timetable = sequelize.define(
  'timetable',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    day: {
      type: DataTypes.STRING(40),
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    time: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = Timetable;
