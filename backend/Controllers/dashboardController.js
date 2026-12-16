
const Lead = require("../Models/Lead");

exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalLeads,
      newLeads,
      contactedLeads,
      convertedLeads,
      recentLeads,
    ] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: "New" }),
      Lead.countDocuments({ status: "Contacted" }),
      Lead.countDocuments({ status: "Converted" }),
      Lead.find().sort({ createdAt: -1 }).limit(5),
    ]);

    const conversionRate = totalLeads
      ? Number(((convertedLeads / totalLeads) * 100).toFixed(2))
      : 0;

    res.json({
      success: true,
      stats: {
        totalLeads,
        newLeads,
        contactedLeads,
        convertedLeads,
        conversionRate,
      },
      recentLeads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
