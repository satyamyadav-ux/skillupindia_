const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const app = express();
const server = http.createServer(app);

// ===================== SOCKET.IO (Chat) =====================
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Active chat rooms
const chatRooms = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join a chat room
  socket.on("join_room", ({ roomId, userId, userName }) => {
    socket.join(roomId);
    chatRooms[roomId] = chatRooms[roomId] || [];
    console.log(`${userName} joined room: ${roomId}`);
    socket.to(roomId).emit("user_joined", { userName });
  });

  // Send message
  socket.on("send_message", ({ roomId, message, senderName, senderId }) => {
    const msgData = {
      message,
      senderName,
      senderId,
      timestamp: new Date().toISOString(),
    };
    io.to(roomId).emit("receive_message", msgData);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// ===================== MIDDLEWARE =====================
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// ===================== ROUTES =====================
// Yeh hona chahiye — sab lowercase
app.use("/api/auth",     require("./routes/auth"));
app.use("/api/mentors",  require("./routes/mentors"));
app.use("/api/sessions", require("./routes/Sessions"));
app.use("/api/messages", require("./routes/Messages"));
// ===================== HEALTH CHECK =====================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SkillUp India API chal raha hai! 🚀",
    version: "1.0.0",
    endpoints: [
      "POST /api/auth/signup",
      "POST /api/auth/login",
      "GET  /api/mentors",
      "GET  /api/mentors/:id",
      "POST /api/sessions/book",
      "GET  /api/sessions/my",
      "GET  /api/messages/:roomId",
    ],
  });
});

// ===================== ERROR HANDLER =====================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Server error aaya!", error: err.message });
});

// ===================== DB + SERVER START =====================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected!");
    server.listen(process.env.PORT, () => {
      console.log(`✅ Server chal raha hai: http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });