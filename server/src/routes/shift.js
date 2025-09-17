const router = require("express").Router();
const Shift = require("../models/Shift");
const auth = require("../middleware/auth");

// Middleware to protect routes (example: only ADMIN can manage shifts)
router.use(auth("ADMIN"));

// Create shift
router.post("/", async (req, res) => {
  // validation of req.body
  const {
    employeeId,
    day,
    start,
    end,
    graceMin,
    breakMin,
    breakThresholdMin,
    tz,
  } = req.body;

  if (!employeeId || !day || !start || !end || !tz) {
    return res.status(400).json({
      error: "Missing required fields: employeeId, day, start, end, tz",
    });
  }
  if (typeof graceMin !== "number" || graceMin < 0) {
    return res
      .status(400)
      .json({ error: "graceMin must be a non-negative number" });
  }
  if (typeof breakMin !== "number" || breakMin < 0) {
    return res
      .status(400)
      .json({ error: "breakMin must be a non-negative number" });
  }
  if (typeof breakThresholdMin !== "number" || breakThresholdMin < 0) {
    return res
      .status(400)
      .json({ error: "breakThresholdMin must be a non-negative number" });
  }
  // Optionally, validate time formats (start, end) and day format
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!timeRegex.test(start) || !timeRegex.test(end)) {
    return res
      .status(400)
      .json({ error: "start and end must be in HH:MM format" });
  }
  const dayRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dayRegex.test(day)) {
    return res.status(400).json({ error: "day must be in YYYY-MM-DD format" });
  }

  try {
    const shift = await Shift.create(req.body);
    res.status(201).json(shift);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all shifts
router.get("/", async (req, res) => {
  try {
    const shifts = await Shift.find();
    res.json(shifts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read single shift
router.get("/:id", async (req, res) => {
  try {
    const shift = await Shift.findById(req.params.id);
    if (!shift) return res.status(404).json({ error: "Shift not found" });
    res.json(shift);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update shift
router.put("/:id", async (req, res) => {
  // validation of req.body can be added here as well
  const {
    employeeId,
    day,
    start,
    end,
    graceMin,
    breakMin,
    breakThresholdMin,
    tz,
  } = req.body;

  if (
    employeeId === undefined ||
    day === undefined ||
    start === undefined ||
    end === undefined ||
    tz === undefined
  ) {
    return res.status(400).json({
      error: "Missing required fields: employeeId, day, start, end, tz",
    });
  }
  if (
    graceMin !== undefined &&
    (typeof graceMin !== "number" || graceMin < 0)
  ) {
    return res
      .status(400)
      .json({ error: "graceMin must be a non-negative number" });
  }
  if (
    breakMin !== undefined &&
    (typeof breakMin !== "number" || breakMin < 0)
  ) {
    return res
      .status(400)
      .json({ error: "breakMin must be a non-negative number" });
  }
  if (
    breakThresholdMin !== undefined &&
    (typeof breakThresholdMin !== "number" || breakThresholdMin < 0)
  ) {
    return res
      .status(400)
      .json({ error: "breakThresholdMin must be a non-negative number" });
  }
  // Optionally, validate time formats (start, end) and day format
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (start !== undefined && !timeRegex.test(start)) {
    return res.status(400).json({ error: "start must be in HH:MM format" });
  }
  if (end !== undefined && !timeRegex.test(end)) {
    return res.status(400).json({ error: "end must be in HH:MM format" });
  }
  const dayRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (day !== undefined && !dayRegex.test(day)) {
    return res.status(400).json({ error: "day must be in YYYY-MM-DD format" });
  }

  try {
    const shift = await Shift.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!shift) return res.status(404).json({ error: "Shift not found" });
    res.json(shift);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete shift
router.delete("/:id", async (req, res) => {
  // validation
  if (!req.params.id) {
    return res.status(400).json({ error: "Missing shift ID in params" });
  }

  try {
    const shift = await Shift.findByIdAndDelete(req.params.id);
    if (!shift) return res.status(404).json({ error: "Shift not found" });
    res.json({ message: "Shift deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
