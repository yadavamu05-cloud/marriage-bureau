const express = require("express");
const router = express.Router();
const Match = require("../models/Match");

// CREATE MATCH (Mutual Logic Optional Later)
router.post("/", async (req, res) => {
  try {
    const match = new Match(req.body);
    await match.save();
    res.json({ message: "Match Sent ❤️", match });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET MATCHES WITH USER DETAILS
router.get("/", async (req, res) => {
  try {
    const matches = await Match.find()
      .populate("senderId")
      .populate("receiverId");

    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;