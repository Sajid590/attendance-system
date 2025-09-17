const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  _id: mongoose.Types.ObjectId,
  employeeId: mongoose.Types.ObjectId,
  day: { type: String }, // e.g. '2025-09-17'
  change: { type: String }, // description of the correction
  reason: { type: String },
  byUserId: mongoose.Types.ObjectId,
  at: { type: Date, default: Date.now }
});
module.exports = mongoose.model('AttendanceCorrection', schema);