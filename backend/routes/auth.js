const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      password: hashedPassword,
    });

    await newUser.save();

    res.json({ message: "Registration successful!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (!user) {
      console.log("No such user"); // debug
      return res.status(400).json({ error: "Invalid credentials" });
    }

    console.log("Plain password:", password); // debug
    console.log("Hashed password from DB:", user.password); // debug

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match result:", isMatch); // debug

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user._id }, "your-secret-key", { expiresIn: "1h" });

    res.json({ token, userId: user._id });
  } catch (err) {
    console.error("Login server error:", err); // debug
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;
