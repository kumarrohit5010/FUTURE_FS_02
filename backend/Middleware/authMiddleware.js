
const jwt = require("jsonwebtoken");
const Admin = require("../Models/Admin");


//this middleware checks whether an administrator has a valid JWT before allowing access to protected APIs.
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  let decoded;

  try {
    const token = authHeader.split(" ")[1];
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }

  if (!decoded.id || typeof decoded.id !== "string") {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }

  let admin;

  try {
    admin = await Admin.findById(decoded.id).select("_id");
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify admin account",
    });
  }

  if (!admin) {
    return res.status(401).json({
      success: false,
      message: "Admin account no longer exists",
    });
  }

  req.admin = { id: admin._id.toString() };
  return next();
};

module.exports = protect;
