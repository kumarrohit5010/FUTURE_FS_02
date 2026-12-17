const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  phone: String,
  company: String,
  message: String,

  source: {
    type: String,
    enum: [
      "Website",
      "Facebook",
      "LinkedIn",
      "Referral",
      "Manual",
      "Other"
    ],
    default: "Website"
  },

  status: {
    type: String,
    enum: ["New", "Contacted", "Converted"],
    default: "New"
  },

  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);