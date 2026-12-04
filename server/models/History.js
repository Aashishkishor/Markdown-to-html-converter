const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    markdown: { type: String, required: true },
    html: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("History", historySchema);
