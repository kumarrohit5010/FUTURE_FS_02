
const Note = require("../Models/Note");
const Lead = require("../Models/Lead");

// Add note
exports.addNote = async (req, res) => {
  try {
    const { content } = req.body;
    const { leadId } = req.params;

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note content is required",
      });
    }

    const lead = await Lead.findById(leadId);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const note = await Note.create({
      lead: leadId,
      content: content.trim(),
      createdBy: req.admin.id,
    });

    res.status(201).json({
      success: true,
      note,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get notes
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      lead: req.params.leadId,
    })
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      notes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
