const router = require('express').Router();
const Punch = require('../models/Punch');
const Shift = require('../models/Shift');
const Employee = require('../models/Employee');
const computeAttendance = require('../utils/computeAttendance');
const auth = require('../middleware/auth');

router.post('/check-in', auth("EMPLOYEE"), async (req, res) => {
  await Punch.create({ employeeId: req.user.id, type: "IN", at: new Date() });
  res.send("Checked in");
});

router.post('/check-out', auth("EMPLOYEE"), async (req, res) => {
  await Punch.create({ employeeId: req.user.id, type: "OUT", at: new Date() });
  res.send("Checked out");
});

router.get('/current-status', auth(), async (req, res) => {
  const employee = await Employee.findOne({ userId: req.user.id });
  if (!employee) return res.status(404).json({ error: "Employee not found" });
  // get last punch
  const punches = await Punch.find({ employeeId: req.user.id }).sort({ at: -1 });
  if (punches.length === 0) return res.json({ status: "OUT" });
  // get shift info
  const shift = await Shift.findOne({ employeeId: employee._id });
  if (!shift) return res.status(400).json({ error: "No shift assigned" });
  // compute status based on last punch and shift timings
  // For simplicity, if last punch is IN, status is IN, else OUT
  // More complex logic can be added here considering shift timings
  // and grace periods
  if (punches[0].type === "IN") {
    // first punch of today
    const firstPunch = await Punch.findOne({ employeeId: req.user.id, at: { $gte: new Date(new Date().toDateString()) } }).sort({ at: 1 });
    
    const now = new Date();
    const shiftStart = new Date(now.toDateString() + ' ' + shift.start);
    const shiftEnd = new Date(now.toDateString() + ' ' + shift.end);
    if (now > shiftEnd) return res.json({ status: "OT" });
    console.log({ firstPunch, shiftStart });
    if (firstPunch.at > shiftStart) return res.json({ status: "LATE IN" });
    return res.json({ status: "IN_SHIFT" });
  }
  if (punches[0].type === "OUT") {
    const now = new Date();
    const shiftEnd = new Date(now.toDateString() + ' ' + shift.end);
    if (now < shiftEnd) return res.json({ status: "EARLY OUT" });
    return res.json({ status: "OUT" });
  }
  return res.json({ status: punches[0].type });
});

router.get('/:employeeId/:day/summary', auth(), async (req, res) => {
  const { employeeId, day } = req.params;
  const punches = await Punch.find({ employeeId });
  const shift = await Shift.findOne({ employeeId });
  const summary = computeAttendance(punches, shift);
  res.json(summary);
});

module.exports = router;
