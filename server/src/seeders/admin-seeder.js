const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance';

const seedAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (adminExists) {
      console.log('Admin user already exists');
      return;
    }

    const passwordHash = await bcrypt.hash('password', 10);

    const admin = new User({
      email: 'admin@example.com',
      passwordHash,
      role: 'ADMIN',
    });

    await admin.save();
    console.log('Admin user created successfully');
  } catch (error) {
    console.error('Error seeding admin user:', error);
  } finally {
    mongoose.disconnect();
  }
};

seedAdmin();
