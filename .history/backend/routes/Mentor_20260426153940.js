const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect, authorize } = require("../Middleware/auth");

// ===================== GET /api/mentors =====================
// Saare mentors list — filter + search support
router.get("/", async (req, res) => {
  try {
    const { skill, city, search, page = 1, limit = 10 } = req.query;

    // Filter build karo
    const filter = { role: "mentor", isVerified: true };

    if (skill) filter.skills = { $in: [skill] };
    if (city) filter.city = { $regex: city, $options: "i" };
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { bio: { $regex: search, $options: "i" } },
        { skills: { $in: [new RegExp(search, "i")] } },
      ];
    }

    const skip = (page - 1) * limit;
    const total = await User.countDocuments(filter);

    const mentors = await User.find(filter)
      .select("name avatarInitials profession bio skills city rating totalSessions")
      .sort({ rating: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      mentors,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== GET /api/mentors/:id =====================
// Ek mentor ki detail
router.get("/:id", async (req, res) => {
  try {
    const mentor = await User.findOne({ _id: req.params.id, role: "mentor" }).select(
      "-password"
    );

    if (!mentor) {
      return res.status(404).json({ success: false, message: "Mentor nahi mila!" });
    }

    res.json({ success: true, mentor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== GET /api/mentors/:id/availability =====================
// Mentor ki availability — placeholder (calendar integration baad mein)
router.get("/:id/availability", async (req, res) => {
  // TODO: Real calendar integration yahan aayega (Google Calendar API etc.)
  const slots = {
    monday:    ["5:00 PM", "6:00 PM", "7:00 PM"],
    tuesday:   ["4:00 PM", "5:00 PM"],
    wednesday: ["5:00 PM", "6:00 PM", "7:00 PM"],
    thursday:  [],
    friday:    ["4:00 PM", "5:00 PM", "6:00 PM"],
    saturday:  ["10:00 AM", "11:00 AM", "12:00 PM"],
    sunday:    [],
  };

  res.json({ success: true, mentorId: req.params.id, availability: slots });
});

// ===================== POST /api/mentors/apply =====================
// Mentor banne ke liye apply karo
router.post("/apply", protect, async (req, res) => {
  try {
    if (req.user.role === "mentor") {
      return res.status(400).json({ success: false, message: "Aap pehle se mentor hain!" });
    }

    const { profession, bio, skills, linkedin } = req.body;

    await User.findByIdAndUpdate(req.user._id, {
      role: "mentor",
      profession,
      bio,
      skills,
      linkedin,
      isVerified: false, // Admin verify karega
    });

    res.json({
      success: true,
      message: "Mentor application submit ho gaya! Team 48 ghante mein contact karegi. 🙏",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;