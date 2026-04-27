const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    duration: {
      type: Number,
      default: 30, // minutes
    },
    topic: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    sessionType: {
      type: String,
      enum: ["free_intro", "paid"],
      default: "free_intro",
    },
    price: {
      type: Number,
      default: 0,
    },
    meetLink: {
      type: String,
      default: "", // Google Meet link
    },
    notes: String,
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    review: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Session", sessionSchema);