const mongoose = require("mongoose");

// NOTE: password is stored in PLAINTEXT for now (learning purpose only).
// TODO before production: hash passwords with bcrypt before saving.
const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
