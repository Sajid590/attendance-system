const router = require('express').Router();
const Punch = require('../models/Punch');
const Shift = require('../models/Shift');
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

router.get('/:employeeId/:day/summary', auth(), async (req, res) => {
  const { employeeId, day } = req.params;
  const punches = await Punch.find({ employeeId });
  const shift = await Shift.findOne({ employeeId });
  const summary = computeAttendance(punches, shift);
  res.json(summary);
});

module.exports = router;
