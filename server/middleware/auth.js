// This is the function for Configuting jwt
const jwt = require("jsonwebtoken");

// Verifies the "Authorization: Bearer <token>" header and sets req.user
function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ success: false, message: "Please log in" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id }; // "id" matches jwt.sign in authRoutes.js
    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Your session has expired. Log in again.",
    });
  }
}
module.exports = auth;
