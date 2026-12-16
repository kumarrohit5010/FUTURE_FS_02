
const Lead = require("../Models/Lead");

// Public contact form
exports.createPublicLead = async (req, res) => {
  try {
    const { name, email, phone, company, service, message } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      service,
      message,
      source: "Website",
    });

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all leads with search and filtering
exports.getLeads = async (req, res) => {
  try {
    const { search = "", status } = req.query;

    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search.trim()) {
        // new RegExp(..., "i") builds a case-insensitive pattern, so ram matches Ram.
      const regex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );

      filter.$or = [
        { name: regex },
        { email: regex },
        { company: regex },
      ];
    }

    const leads = await Lead.find(filter).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get individual lead
exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({ success: true, lead });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid lead ID",
    });
  }
};


// Admin creates lead manually
exports.createLead = async (req, res) => {
  try {
    const { name, email, phone, company, service, source, message } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      service,
      source,
      message,
    });

    res.status(201).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// Update lead
exports.updateLead = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "email",
      "phone",
      "company",
      "service",
      "source",
      "message",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({ success: true, lead });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update lead status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowed = ["New", "Contacted", "Converted"];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead status",
      });
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({
      success: true,
      message: "Status updated successfully",
      lead,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete lead
exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({
      success: true,
      message: "Lead deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
