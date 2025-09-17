const router = require('express').Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !await bcrypt.compare(password, user.passwordHash))
    return res.status(401).send("Invalid credentials");
  const token = jwt.sign({ id: user._id, role: user.role }, "secret");
  res.json({ token, role: user.role, email: user.email, id: user._id });
});

module.exports = router;
