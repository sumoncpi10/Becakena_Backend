// 📁 backend/middleware/auth.js
const jwt = require("jsonwebtoken");

// Protect routes middleware
// roles = array of allowed roles, e.g., ["admin", "vendor"]
module.exports = (roles = []) => {
  return (req, res, next) => {
    try {
      // Get token from Authorization header
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res
          .status(401)
          .json({ success: false, error: "No token provided" });
      }

      const token = authHeader.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // attach user info to request

      // Role check if roles array is provided
      if (roles.length > 0 && !roles.includes(decoded.role)) {
        return res
          .status(403)
          .json({ success: false, error: "You do not have permission" });
      }

      next();
    } catch (err) {
      console.error(err);
      res.status(401).json({ success: false, error: "Invalid or expired token" });
    }
  };
};