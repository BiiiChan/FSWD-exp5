const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// Create project (admin)
router.post("/", auth, admin, async (req, res) => {
  try {
    const proj = new Project({ ...req.body, owner: req.user.id });
    await proj.save();
    res.json(proj);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read all (public)
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Read single
router.get("/:id", async (req, res) => {
  try {
    const p = await Project.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Not found" });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update (admin)
router.put("/:id", auth, admin, async (req, res) => {
  try {
    const p = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete (admin)
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
