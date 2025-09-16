const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  employeeId: mongoose.Types.ObjectId,
  at: Date,
  type: { type: String, enum: ["IN", "OUT"] }
});
module.exports = mongoose.model('Punch', schema);
