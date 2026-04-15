const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");

// CREATE PROFILE
router.post("/", async (req, res) => {
  try {
    const profile = new Profile(req.body);
    await profile.save();
    res.json({ message: "Profile Created ❤️", profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL PROFILES
router.get("/", async (req, res) => {
  try {
    const profiles = await Profile.find();
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;