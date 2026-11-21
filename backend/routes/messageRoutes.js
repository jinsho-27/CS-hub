
import express from "express";
import Message from "../models/Message.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student submits a contact message
router.post("/", protect, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    const newMessage = await Message.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Your message was submitted successfully!",
      data: newMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to submit message.",
    });
  }
});

// Admin views all submitted messages
router.get("/", protect, authorize("admin"), async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: messages.length,
      messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch messages.",
    });
  }
});

export default router;
