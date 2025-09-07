const express = require("express");
const router = express.Router();
const Bio = require("../models/Bio");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// For simplicity: assume one bio entry per owner. Admin creates/updates.
router.post("/", auth, admin, async (req, res) => {
  try {
    const existing = await Bio.findOne({ owner: req.user.id });
    if (existing) {
      existing.set(req.body);
      await existing.save();
      return res.json(existing);
    }
    const b = new Bio({ ...req.body, owner: req.user.id });
    await b.save();
    res.json(b);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read bio (public) - returns latest
router.get("/", async (req, res) => {
  try {
    const b = await Bio.findOne().sort({ createdAt: -1 });
    res.json(b);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read by ID (optional)
router.get("/:id", async (req, res) => {
  try {
    const b = await Bio.findById(req.params.id);
    res.json(b);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
