const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // Token header se lo
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Login karo pehle — token nahi mila!",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({ success: false, message: "User nahi mila!" });
    }

    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Token invalid hai!" });
  }
};

// Role check middleware
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied! Yeh route sirf ${roles.join(", ")} ke liye hai.`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };