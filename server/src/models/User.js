const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  email: String,
  passwordHash: String,
  role: { type: String, enum: ["ADMIN", "EMPLOYEE"] }
});
module.exports = mongoose.model('User', schema);
