const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: mongoose.Types.ObjectId,
  name: { type: String, required: true },
  status: { type: String, enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' }
});
module.exports = mongoose.model('Employee', schema);