const express = require('express');
const router = express.Router();

// Simple test route
router.get('/', (req, res) => {
  res.send("Admin routes working");
});

module.exports = router;
