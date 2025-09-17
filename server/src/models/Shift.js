const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  employeeId: mongoose.Types.ObjectId,
  day: { type: String }, // e.g. '2025-09-17'
  start: { type: String }, // e.g. '09:00'
  end: { type: String }, // e.g. '18:00'
  graceMin: { type: Number },
  breakMin: { type: Number },
  breakThresholdMin: { type: Number },
  tz: { type: String } // e.g. 'Asia/Dhaka'
});
module.exports = mongoose.model('Shift', schema);