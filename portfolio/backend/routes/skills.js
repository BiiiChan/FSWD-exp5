const express = require("express");
const router = express.Router();
const Skill = require("../models/Skill");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// Create
router.post("/", auth, admin, async (req, res) => {
  try {
    const s = new Skill({ ...req.body, owner: req.user.id });
    await s.save();
    res.json(s);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read all
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ name: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update
router.put("/:id", auth, admin, async (req, res) => {
  try {
    const s = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(s);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
