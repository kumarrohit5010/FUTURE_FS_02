
const express = require("express");
const router = express.Router();

const protect = require("../Middleware/authMiddleware");

const {
  addNote,
  getNotes,
} = require("../Controllers/noteController");

router.post("/:leadId", protect, addNote);
router.get("/:leadId", protect, getNotes);

module.exports = router;
