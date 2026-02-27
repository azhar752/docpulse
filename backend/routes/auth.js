const express = require("express");
const router = express.Router();
const User = require("../models/User.js");
const bcrypt = require("bcryptjs");

// 1. REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({ name, email, password: hashedPassword });
    await user.save();
    res.status(201).json({ message: "User registered successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// 2. LOGIN (Ab ye poora user data bhejega)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid Credentials" });

    // ✅ Yahan hum poora user object bhej rahe hain taaki profile load ho sake
    res.json({
      message: "Login Successful!",
      user: user,
    });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// 3. UPDATE PROFILE (Aapka naya route)
router.put("/update-profile/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body }, // Saara data ek saath update karega
      { new: true },
    );
    res.json({ message: "Profile Updated!", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Update Failed" });
  }
});

module.exports = router;
