const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');

// Create a new user (Admin only)
router.post('/', auth("ADMIN"), async (req, res) => {
  const { email, password, role } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  const user = new User({ email, passwordHash, role });
  await user.save();
  res.status(201).json({ id: user._id, email: user.email, role: user.role });
});

// Get all users (Admin only)
router.get('/', async (req, res) => {
  const users = await User.find({}, '-passwordHash');
  res.json(users);
});

module.exports = router;