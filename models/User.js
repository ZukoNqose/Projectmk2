const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: String,
  password: String,
  email: String,
  phone: String,
  dob: Date
});

module.exports = mongoose.model("User", UserSchema);
