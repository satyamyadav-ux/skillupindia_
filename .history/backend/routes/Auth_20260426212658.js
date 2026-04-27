const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");        // ← Yeh missing tha!
const User = require("../models/User");
const { protect } = require(".../middleware/auth");  // ← small m
// JWT token generate karo
function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
}

// ===================== POST /api/auth/signup =====================
// Student ya Mentor signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone, city, role, class: studentClass, interests, profession, skills, linkedin, bio } = req.body;

    // Email already hai?
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Yeh email pehle se registered hai!" });
    }

    // User banao
    const user = await User.create({
      name,
      email,
      password,
      phone,
      city,
      role: role || "student",
      class: studentClass,
      interests,
      profession,
      skills,
      linkedin,
      bio,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "Account ban gaya! Welcome to SkillUp India 🎉",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarInitials: user.avatarInitials,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== POST /api/auth/login =====================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email aur password dono chahiye!" });
    }

    // Password bhi select karo (by default hidden hai)
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ success: false, message: "Email ya password galat hai!" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Email ya password galat hai!" });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: `Welcome back, ${user.name}! 🙏`,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
        avatarInitials: user.avatarInitials,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== GET /api/auth/me =====================
// Apna profile dekho (login required)
router.get("/me", protect, async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// ===================== PUT /api/auth/update =====================
// Profile update karo
router.put("/update", protect, async (req, res) => {
  try {
    const { name, phone, city, bio, skills, interests } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, city, bio, skills, interests },
      { new: true, runValidators: true }
    );

    res.json({ success: true, message: "Profile update ho gaya!", user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;