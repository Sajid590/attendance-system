const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/attendance");

app.use('/auth', require('./routes/auth'));
app.use('/attendance', require('./routes/attendance'));
app.use('/admin', require('./routes/admin'));
app.use('/users', require('./routes/user'));
app.use('/employee', require('./routes/employee'));
app.use('/shift', require('./routes/shift'));

app.listen(4000, () => console.log("Server running on 4000"));
