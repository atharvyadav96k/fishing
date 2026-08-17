const jwt = require("jsonwebtoken");

function requireAdmin(req, res, next) {
  const token = req.cookies.adminToken;
  if (!token) return res.redirect("/admin/login");

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload.isAdmin) return res.redirect("/admin/login");
    req.admin = payload;
    next();
  } catch (err) {
    res.clearCookie("adminToken");
    return res.redirect("/admin/login");
  }
}

module.exports = requireAdmin;
