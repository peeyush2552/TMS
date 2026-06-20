const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired. Please login again.",
        expired: true,
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid token.",
    });
  }
};

const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "admin") {
      next();
    } else {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }
  });
};

const verifyManager = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "manager" || req.user.role === "admin") {
      next();
    } else {
      return res.status(403).json({
        success: false,
        message: "Access denied. Manager only.",
      });
    }
  });
};

const verifyEmployee = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role === "employee" || req.user.role === "admin") {
      next();
    } else {
      return res.status(403).json({
        success: false,
        message: "Access denied. Employee only.",
      });
    }
  });
};

module.exports = {
  verifyToken,
  verifyAdmin,
  verifyManager,
  verifyEmployee,
};
