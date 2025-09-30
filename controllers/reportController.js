// controllers/reportController.js
const ReportModel = require("../models/reportModel");

/**
 * GET /api/reports/compliance?month=Sep-2025
 * Returns JSON summary + per-user breakdown
 */
async function getComplianceReport(req, res) {
  try {
    const month = req.query.month;
    if (!month) return res.status(400).json({ message: "Query param 'month' required (e.g., Sep-2025)" });

    const totals = await ReportModel.getComplianceTotalsByMonth(month);
    const perUser = await ReportModel.getComplianceByUser(month);

    res.json({
      month,
      totals,
      perUser,
    });
  } catch (err) {
    console.error("Compliance report error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

/**
 * GET /api/reports/compliance/csv?month=Sep-2025
 * Returns CSV download (per-user breakdown)
 */
async function exportComplianceCsv(req, res) {
  try {
    const month = req.query.month;
    if (!month) return res.status(400).json({ message: "Query param 'month' required (e.g., Sep-2025)" });

    const rows = await ReportModel.getComplianceByUser(month);

    // Build CSV header
    const header = [
      "PayrollRunID",
      "UserID",
      "Name",
      "GrossSalary",
      "PF",
      "ESI",
      "TDS",
      "NetSalary",
    ];
    const csvRows = [header.join(",")];

    // Build CSV lines safely (escape commas & quotes)
    for (const r of rows) {
      const line = [
        r.PayrollRunID,
        r.UserID,
        `"${String(r.Name || "").replace(/"/g, '""')}"`,
        Number(r.GrossSalary || 0).toFixed(2),
        Number(r.PF || 0).toFixed(2),
        Number(r.ESI || 0).toFixed(2),
        Number(r.TDS || 0).toFixed(2),
        Number(r.NetSalary || 0).toFixed(2),
      ].join(",");
      csvRows.push(line);
    }

    const csv = csvRows.join("\n");

    res.setHeader("Content-Disposition", `attachment; filename="compliance_${month}.csv"`);
    res.setHeader("Content-Type", "text/csv");
    res.send(csv);
  } catch (err) {
    console.error("Compliance CSV export error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getComplianceReport,
  exportComplianceCsv,
};
