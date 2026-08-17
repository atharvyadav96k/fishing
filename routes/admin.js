const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const requireAdmin = require("../middleware/adminAuth");

const router = express.Router();

router.get("/login", (req, res) => {
  res.render("admin-login", { error: null });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign(
      { isAdmin: true, username },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    res.cookie("adminToken", token, { httpOnly: true });
    return res.redirect("/admin/dashboard");
  }

  res.render("admin-login", { error: "Invalid admin credentials." });
});

router.get("/dashboard", requireAdmin, async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 }).lean();
  res.render("admin-dashboard", { admin: req.admin, users });
});

router.get("/logout", (req, res) => {
  res.clearCookie("adminToken");
  res.redirect("/admin/login");
});

module.exports = router;
