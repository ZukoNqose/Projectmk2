const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.post("/update", async (req, res) => {
  const { id, email, phone, dob } = req.body;

  await User.findByIdAndUpdate(id, { email, phone, dob });
  res.json({ message: "Profile updated successfully" });
});

module.exports = router;
