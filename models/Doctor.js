const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  // Link doctor to a user account (login system)
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  fullName: {
    type: String,
    required: true
  },
  specialization: {
    type: String,
    required: true
  },

  department: {
    type: String,
    required: true
  },

  hospital: {
    type: String
  },

  experience: {
    type: Number, // years of experience
    default: 0
  },

  bio: {
    type: String
  },

  availability: [
    {
      day: String,       // e.g. "Monday"
      startTime: String, // "09:00"
      endTime: String    // "17:00"
    }
  ],

  rating: {
    type: Number,
    default: 0
  },
  isVerified: {
    type: Boolean,
    default: false // important for real medical system
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Doctor", DoctorSchema);
