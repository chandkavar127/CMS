require('dotenv').config();
const bcrypt = require('bcryptjs');
const app = require('./app');
const { sequelize, User } = require('./models');
const { ROLES } = require('./config/constants');

const PORT = Number(process.env.PORT || 5000);

const seedAdmin = async () => {
  if (process.env.SEED_ADMIN_ON_START !== 'true') {
    return;
  }

  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME || 'Super Admin';

  if (!email || !password) {
    return;
  }

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    password: hashedPassword,
    role: ROLES.ADMIN,
  });

  // Keep startup logs concise and explicit for first-run ops.
  console.log('Default admin account seeded.');
};

const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await seedAdmin();

    app.listen(PORT, () => {
      console.log(`Backend server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start backend:', error.message);
    process.exit(1);
  }
};

startServer();
