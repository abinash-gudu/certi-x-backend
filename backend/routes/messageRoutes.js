import express from "express";
import Message from "../models/Message.js";

const router = express.Router();

// Add message
router.post("/", async (req, res) => {
  const msg = new Message(req.body);
  await msg.save();
  res.json(msg);
});

// Get all messages
router.get("/", async (req, res) => {
  const msgs = await Message.find().sort({ createdAt: -1 });
  res.json(msgs);
});

export default router;