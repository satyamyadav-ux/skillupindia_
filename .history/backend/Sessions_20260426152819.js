const express = require("express");
const router = express.Router();
const Session = require("../models/Session");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

// ===================== POST /api/sessions/book =====================
// Session book karo
router.post("/book", protect, async (req, res) => {
  try {
    const { mentorId, date, time, topic, sessionType } = req.body;

    // Mentor exist karta hai?
    const mentor = await User.findOne({ _id: mentorId, role: "mentor" });
    if (!mentor) {
      return res.status(404).json({ success: false, message: "Mentor nahi mila!" });
    }

    // Same slot already booked hai?
    const existing = await Session.findOne({
      mentor: mentorId,
      date: new Date(date),
      time,
      status: { $in: ["pending", "confirmed"] },
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Yeh slot pehle se booked hai! Doosra time choose karo.",
      });
    }

    // Free session pehle le chuka hai?
    if (sessionType === "free_intro") {
      const freeSession = await Session.findOne({
        student: req.user._id,
        mentor: mentorId,
        sessionType: "free_intro",
      });

      if (freeSession) {
        return res.status(400).json({
          success: false,
          message: "Is mentor ke saath free session pehle le chuke ho!",
        });
      }
    }

    const session = await Session.create({
      student: req.user._id,
      mentor: mentorId,
      date: new Date(date),
      time,
      topic: topic || "Career Guidance",
      sessionType: sessionType || "free_intro",
      price: sessionType === "free_intro" ? 0 : 199,
      // TODO: Auto-generate Google Meet link
      meetLink: `https://meet.google.com/placeholder-${Date.now()}`,
    });

    await session.populate("mentor", "name email avatarInitials");
    await session.populate("student", "name email");

    res.status(201).json({
      success: true,
      message: "Session book ho gaya! 🎉 Meet link email pe bheja jayega.",
      session,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== GET /api/sessions/my =====================
// Apne saare sessions dekho
router.get("/my", protect, async (req, res) => {
  try {
    const filter =
      req.user.role === "mentor"
        ? { mentor: req.user._id }
        : { student: req.user._id };

    const sessions = await Session.find(filter)
      .populate("mentor", "name avatarInitials profession")
      .populate("student", "name avatarInitials")
      .sort({ date: -1 });

    res.json({ success: true, sessions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== PUT /api/sessions/:id/status =====================
// Session status update karo (mentor only)
router.put("/:id/status", protect, async (req, res) => {
  try {
    const { status } = req.body;
    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ success: false, message: "Session nahi mila!" });
    }

    // Sirf mentor apna session update kar sakta hai
    if (session.mentor.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Permission nahi hai!" });
    }

    session.status = status;
    await session.save();

    // Session complete hone pe mentor ka count badhao
    if (status === "completed") {
      await User.findByIdAndUpdate(session.mentor, { $inc: { totalSessions: 1 } });
    }

    res.json({ success: true, message: `Session ${status}!`, session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== POST /api/sessions/:id/review =====================
// Session ke baad review do
router.post("/:id/review", protect, async (req, res) => {
  try {
    const { rating, review } = req.body;
    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ success: false, message: "Session nahi mila!" });
    }

    if (session.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Sirf student review de sakta hai!" });
    }

    session.rating = rating;
    session.review = review;
    session.status = "completed";
    await session.save();

    // Mentor ki average rating update karo
    const sessions = await Session.find({ mentor: session.mentor, rating: { $exists: true } });
    const avgRating = sessions.reduce((sum, s) => sum + s.rating, 0) / sessions.length;
    await User.findByIdAndUpdate(session.mentor, { rating: avgRating.toFixed(1) });

    res.json({ success: true, message: "Review dene ke liye shukriya! 🙏" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;