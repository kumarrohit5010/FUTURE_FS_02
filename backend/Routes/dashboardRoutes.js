
const express = require("express");
const router = express.Router();

const protect = require("../Middleware/authMiddleware");

const {
  getDashboardStats,
} = require("../Controllers/dashboardController");

router.get("/stats", protect, getDashboardStats);

module.exports = router;
