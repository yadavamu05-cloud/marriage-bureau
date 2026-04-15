const express = require("express");
const router = express.Router();
const User = require("../models/User");

// SIGNUP
router.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "User Registered ❤️", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({
      email: req.body.email,
      password: req.body.password
    });

    if (!user) {
      return res.json({ message: "Invalid credentials ❌" });
    }

    res.json({ message: "Login successful ❤️", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL USERS (FOR PROFILES PAGE)
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;