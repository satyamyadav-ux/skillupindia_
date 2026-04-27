const express = require("express");
const router = express.Router();
const Message = require("../models/Message");
const { protect } = require("../middleware/auth");

// Room ID generate karo (student + mentor ke IDs se)
function getRoomId(userId1, userId2) {
  return [userId1, userId2].sort().join("_");
}

// ===================== GET /api/messages/:otherUserId =====================
// Kisi ke saath purani messages dekho
router.get("/:otherUserId", protect, async (req, res) => {
  try {
    const roomId = getRoomId(req.user._id.toString(), req.params.otherUserId);

    const messages = await Message.find({ roomId })
      .populate("sender", "name avatarInitials")
      .sort({ createdAt: 1 })
      .limit(100); // Last 100 messages

    res.json({ success: true, roomId, messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== POST /api/messages/:otherUserId =====================
// Message save karo (Socket.IO ke saath use hoga)
router.post("/:otherUserId", protect, async (req, res) => {
  try {
    const { message } = req.body;
    const roomId = getRoomId(req.user._id.toString(), req.params.otherUserId);

    const msg = await Message.create({
      roomId,
      sender: req.user._id,
      senderName: req.user.name,
      message,
    });

    await msg.populate("sender", "name avatarInitials");

    res.status(201).json({ success: true, message: msg });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ===================== GET /api/messages/conversations/list =====================
// Apni saari conversations ki list
router.get("/conversations/list", protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();

    // Unique rooms dhundho jisme user hai
    const messages = await Message.find({
      roomId: { $regex: userId },
    })
      .sort({ createdAt: -1 })
      .limit(50);

    // Unique conversations nikalo
    const roomsSeen = new Set();
    const conversations = [];

    for (const msg of messages) {
      if (!roomsSeen.has(msg.roomId)) {
        roomsSeen.add(msg.roomId);
        conversations.push({
          roomId: msg.roomId,
          lastMessage: msg.message,
          lastTime: msg.createdAt,
        });
      }
    }

    res.json({ success: true, conversations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;