const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const requireAuth = require("./middleware/auth");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("welcome");
});

app.use("/", authRoutes);
app.use("/admin", adminRoutes);

app.get("/dashboard", requireAuth, (req, res) => {
  res.render("dashboard", { user: req.user });
});

module.exports = app;
