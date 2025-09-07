const mongoose = require("mongoose");

const bioSchema = new mongoose.Schema(
  {
    name: String,
    title: String,
    summary: String,
    contactEmail: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bio", bioSchema);
