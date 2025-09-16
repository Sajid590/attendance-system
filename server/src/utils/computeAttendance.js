const dayjs = require('dayjs');

function computeAttendance(punches, shift) {
  if (!shift) return { worked: 0, late: 0, ot: 0, status: "ABSENT" };

  let inPunch = punches.find(p => p.type === "IN");
  let outPunch = punches.find(p => p.type === "OUT");

  if (!inPunch) return { status: "ABSENT" };
  if (!outPunch) return { status: "OPEN_SESSION" };

  let start = dayjs(inPunch.at);
  let end = dayjs(outPunch.at);
  let worked = end.diff(start, 'minute');

  // Late
  let late = start.isAfter(dayjs(shift.start).add(shift.graceMin, "minute"))
    ? start.diff(dayjs(shift.start).add(shift.graceMin, "minute"), 'minute')
    : 0;

  // Deduct break if worked ≥ threshold
  if (worked >= shift.breakThresholdMin) worked -= shift.breakMin;

  // OT
  let ot = end.isAfter(dayjs(shift.end))
    ? Math.min(end.diff(dayjs(shift.end), 'minute'), 180)
    : 0;

  return { worked, late, ot, status: "PRESENT" };
}
module.exports = computeAttendance;
