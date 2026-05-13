const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const User = require("../models/User");
// Create appointment
router.post("/book", async (req, res) => {
  try {
    const { patientId, doctorId, date } = req.body;
    const appointment = new Appointment({
      patient: patientId,
      doctor: doctorId,
      date
    });
    await appointment.save();
    res.json({ message: "Appointment booked", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Get doctors by specialization
router.get("/doctors/:specialization", async (req, res) => {
  try {
    const doctors = await User.find({
      role: "doctor",
      specialization: req.params.specialization
    });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;
