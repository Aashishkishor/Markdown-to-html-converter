require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { markdownToHtml } = require("./converter");
const History = require("./models/History");

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// MongoDB is optional: without MONGO_URI the converter still works, only history is off.
let dbReady = false;
if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      dbReady = true;
      console.log("MongoDB connected");
    })
    .catch((err) => console.log("MongoDB error:", err.message));
} else {
  console.log("No MONGO_URI set: running without history.");
}

// Convert only (no database). Used for the live preview.
app.post("/api/convert", (req, res) => {
  const { markdown = "", options = {} } = req.body;
  res.json({ html: markdownToHtml(markdown, options) });
});

// Save one conversion
app.post("/api/history", async (req, res) => {
  if (!dbReady) return res.status(503).json({ error: "Database not connected" });
  try {
    const { markdown = "", options = {} } = req.body;
    const item = await History.create({ markdown, html: markdownToHtml(markdown, options) });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: "Could not save" });
  }
});

// Last 10 saved items
app.get("/api/history", async (req, res) => {
  if (!dbReady) return res.json([]);
  try {
    const items = await History.find().sort({ createdAt: -1 }).limit(10);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Could not load history" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
