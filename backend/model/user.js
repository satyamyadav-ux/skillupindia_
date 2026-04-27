const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name required hai"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email required hai"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password required hai"],
      minlength: 6,
      select: false, // Password by default return nahi hoga
    },
    phone: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ["student", "mentor", "admin"],
      default: "student",
    },
    // Student specific
    class: {
      type: String,
    },
    interests: [String],

    // Mentor specific
    profession: String,
    bio: String,
    skills: [String],
    linkedin: String,
    isVerified: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 0,
    },
    totalSessions: {
      type: Number,
      default: 0,
    },
    avatarInitials: String,
  },
  { timestamps: true }
);

// Password hash karo save se pehle
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  // Avatar initials auto set karo
  if (this.name && !this.avatarInitials) {
    const parts = this.name.trim().split(" ");
    this.avatarInitials = parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].substring(0, 2).toUpperCase();
  }
  next();
});

// Password compare method
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);