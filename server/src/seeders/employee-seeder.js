const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance';

const seedEmployee = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    // Employee 1
    const employeeExists1 = await User.findOne({ email: 'employee@example.com' });
    if (!employeeExists1) {
      const passwordHash1 = await bcrypt.hash('password', 10);
      const employee1 = new User({
        email: 'employee@example.com',
        passwordHash: passwordHash1,
        role: 'EMPLOYEE',
      });
      await employee1.save();
      const Employee = require('../models/Employee');
      const empDoc1 = new Employee({
        name: 'John Doe',
        email: 'johndoe@example.com',
        userId: employee1._id,
        status: 'ACTIVE'
      });
      await empDoc1.save();
      console.log('Employee 1 created successfully');
    } else {
      console.log('Employee 1 already exists');
    }

    // Employee 2
    const employeeExists2 = await User.findOne({ email: 'employee2@example.com' });
    if (!employeeExists2) {
      const passwordHash2 = await bcrypt.hash('password', 10);
      const employee2 = new User({
        email: 'employee2@example.com',
        passwordHash: passwordHash2,
        role: 'EMPLOYEE',
      });
      await employee2.save();
      const Employee = require('../models/Employee');
      const empDoc2 = new Employee({
        name: 'Jane Smith',
        email: 'janesmith@example.com',
        userId: employee2._id,
        status: 'ACTIVE'
      });
      await empDoc2.save();
      console.log('Employee 2 created successfully');
    } else {
      console.log('Employee 2 already exists');
    }

  } catch (error) {
    console.error('Error seeding employee users:', error);
  } finally {
    mongoose.disconnect();
  }
};

seedEmployee();
