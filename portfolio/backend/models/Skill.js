const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: String,
    level: String, // e.g., Beginner/Intermediate/Advanced or percent
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
