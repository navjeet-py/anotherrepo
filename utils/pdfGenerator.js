const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// Currency formatter
const formatCurrency = (amount) => `₹${Number(amount).toFixed(2)}`;

const generatePayslip = async (payroll, filePath) => {
  return new Promise((resolve, reject) => {
    try {
      // ✅ Ensure directory exists
      fs.mkdirSync(path.dirname(filePath), { recursive: true });

      const doc = new PDFDocument();
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      // Header
      doc.fontSize(20).text("Company XYZ Pvt Ltd", { align: "center" });
      doc.moveDown();

      doc.fontSize(16).text(`Payslip for ${payroll.MonthYear}`, { align: "center" });
      doc.moveDown();

      // Employee Info
      doc.fontSize(12).text(`Employee ID: ${payroll.UserID}`);
      if (payroll.Name) doc.text(`Employee Name: ${payroll.Name}`);
      if (payroll.Email) doc.text(`Email: ${payroll.Email}`);
      doc.text(`Month-Year: ${payroll.MonthYear}`);
      doc.moveDown();

      // Salary Breakdown
      doc.fontSize(12).text(`Gross Salary: ${formatCurrency(payroll.GrossSalary)}`);
      doc.text(`PF: ${formatCurrency(payroll.PF)}`);
      doc.text(`ESI: ${formatCurrency(payroll.ESI)}`);
      doc.text(`TDS: ${formatCurrency(payroll.TDS)}`);
      doc.text(`Net Salary: ${formatCurrency(payroll.NetSalary)}`);
      doc.moveDown();

      // Footer
      doc.text("This is a system-generated payslip.", { align: "center" });

      doc.end();

      stream.on("finish", resolve);
      stream.on("error", reject);
      doc.on("error", reject); // catch PDFKit errors
    } catch (err) {
      reject(err);
    }
  });
};

module.exports = { generatePayslip };
