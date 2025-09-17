const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  _id: mongoose.Types.ObjectId,
  employeeId: mongoose.Types.ObjectId,
  day: { type: String }, // e.g. '2025-09-17'
  from: { type: String }, // optional, e.g. '09:00'
  to: { type: String }, // optional, e.g. '18:00'
  type: { type: String, enum: ['PAID', 'UNPAID'], required: true }
});
module.exports = mongoose.model('Leave', schema);