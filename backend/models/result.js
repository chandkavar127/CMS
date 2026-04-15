const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Result = sequelize.define(
  'results',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    marks: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
      validate: { min: 0, max: 100 },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = Result;
