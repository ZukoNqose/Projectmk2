const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/update", async (req, res) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    await User.findByIdAndUpdate(decoded.id, {
      email: req.body.email,
      phone: req.body.phone,
      dob: req.body.dob
    });

    res.json({ message: "Profile updated successfully" });
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
  }
});

module.exports = router;
