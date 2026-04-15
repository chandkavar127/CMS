const bcrypt = require('bcryptjs');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/apiError');
const { signToken } = require('../utils/jwt');
const { User } = require('../models');
const { ROLES } = require('../config/constants');

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new ApiError(409, 'Email is already registered.');
  }

  let normalizedRole = ROLES.STUDENT;
  if (role === ROLES.ADMIN) {
    if (!process.env.ADMIN_REGISTRATION_KEY || req.body.adminKey !== process.env.ADMIN_REGISTRATION_KEY) {
      throw new ApiError(403, 'Admin registration is not allowed.');
    }
    normalizedRole = ROLES.ADMIN;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: normalizedRole,
  });

  const token = signToken({ id: user.id, role: user.role });

  res.status(201).json({
    success: true,
    message: 'Registration successful.',
    token,
    user: sanitizeUser(user),
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const token = signToken({ id: user.id, role: user.role });

  res.status(200).json({
    success: true,
    message: 'Login successful.',
    token,
    user: sanitizeUser(user),
  });
});

module.exports = {
  register,
  login,
};
