
const express = require("express");
const router = express.Router();

const {
  setupAdmin,
  loginAdmin,
  deleteAdminAccount,
} = require("../Controllers/authController");
const protect = require("../Middleware/authMiddleware");

router.post("/setup", setupAdmin);
router.post("/login", loginAdmin);
router.delete("/me", protect, deleteAdminAccount);

module.exports = router;
