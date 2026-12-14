const jwt = require("jsonwebtoken");
const User = require("../model/user.model");

const protect = async (req, res, next) => {
  try {
    let token;
    // 1. Header se Bearer token check karein
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please login first.",
      });
    }
    // 2. Token verify karein (same secret key jo login mein use ki thi)
    const decoded = jwt.verify(token, process.env.JSON_SECRET_KEY);

    // 3. Token ki id se user fetch
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found or token invalid.",
      });
    }
    // 4. User ko request object mein save karein
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please login again.",
    });
  }
};
module.exports = protect;
