const path = require("path");
const fs = require("fs");
const Payslip = require("../models/payslipModel");
const PayrollRun = require("../models/payrollRunModel"); // to fetch payroll data
const pdfGenerator = require("../utils/pdfGenerator");

//  Generate monthly payslip PDF
const generate = async (req, res) => {
  try {
    const { payrollRunId } = req.body;

    // 1. Get payroll run data
    const payroll = await PayrollRun.getById(payrollRunId);
    if (!payroll) return res.status(404).json({ error: "Payroll run not found" });

    // 2. Build file path
    const fileName = `payslip_${payroll.UserID}_${payroll.MonthYear}.pdf`;
    const filePath = path.join(process.env.PAYSLIP_DIR || "./payslips", fileName);

    // 3. Generate PDF file
    await pdfGenerator.generatePayslip(payroll, filePath);

    // 4. Save DB record
    const payslipId = await Payslip.create(payrollRunId, filePath);

    res.status(201).json({ message: "Payslip generated", payslipId, filePath });
  } catch (err) {
    console.error("Error generating payslip:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

// Fetch payslips for logged-in user
const getByUser = async (req, res) => {
  try {
    const userId = req.user.userId; // from JWT
    const payslips = await Payslip.getByUser(userId);
    res.json(payslips);
  } catch (err) {
    console.error("Error fetching payslips:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

//  Download a payslip by ID
const download = async (req, res) => {
  try {
    const payslip = await Payslip.getById(req.params.id);
    if (!payslip) return res.status(404).json({ error: "Payslip not found" });

    const filePath = path.resolve(payslip.FilePath);
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: "File missing" });

    res.download(filePath);
  } catch (err) {
    console.error("Error downloading payslip:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

module.exports = { generate, getByUser, download };
