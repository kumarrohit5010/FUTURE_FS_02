
const express = require("express");
const router = express.Router();

const protect = require("../Middleware/authMiddleware");

const {
  createPublicLead,
  getLeads,
  getLead,
  createLead,
  updateLead,
  updateStatus,
  deleteLead,
} = require("../Controllers/leadController");

// Public endpoint
router.post("/", createPublicLead);

// Protected endpoints
router.get("/", protect, getLeads);
router.get("/:id", protect, getLead);
router.post("/admin", protect, createLead);
router.put("/:id", protect, updateLead);
router.patch("/:id/status", protect, updateStatus);
router.delete("/:id", protect, deleteLead);

module.exports = router;
