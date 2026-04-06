import express from "express";
import Certificate from "../models/Certificate.js";

const router = express.Router();

// Create
router.post("/", async (req, res) => {
  const cert = new Certificate(req.body);
  await cert.save();
  res.json(cert);
});

// Get all
router.get("/", async (req, res) => {
  const certs = await Certificate.find();
  res.json(certs);
});

// Get by ID
router.get("/:id", async (req, res) => {
  const cert = await Certificate.findOne({ certificateId: req.params.id });
  res.json(cert);
});

export default router;