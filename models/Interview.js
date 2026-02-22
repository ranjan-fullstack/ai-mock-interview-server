const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserMockIn",
  },
  role: {
    type: String,
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
  },
  strengths: {
    type: String,
  },
  weaknesses: {
    type: String,
  },
  suggestions: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model("Interview", interviewSchema);