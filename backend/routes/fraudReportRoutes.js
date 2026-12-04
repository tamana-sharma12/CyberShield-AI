
const express = require("express");
const mongoose = require("mongoose");
const FraudReport = require("../models/FraudReport");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create a new fraud report
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      fraudType,
      amount,
      date,
      description,
      contact
    } = req.body;

    if (!fraudType || amount === undefined || !date || !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required report details."
      });
    }

    if (Number(amount) < 0 || !Number.isFinite(Number(amount))) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid financial loss amount."
      });
    }

    const report = await FraudReport.create({
      userId: req.user.id,
      reportId: `CSR-${Date.now()}`,
      fraudType,
      amount: Number(amount),
      date,
      description,
      contact: contact || ""
    });

    return res.status(201).json({
      success: true,
      message: "Fraud report saved successfully.",
      report
    });

  } catch (error) {
    console.error("Fraud Report Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save fraud report."
    });
  }
});

// Get logged-in user's fraud reports
router.get("/", authMiddleware, async (req, res) => {
  try {
    const reports = await FraudReport.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalReports: reports.length,
      reports
    });

  } catch (error) {
    console.error("Fetch Fraud Reports Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch fraud reports."
    });
  }
});

// Admin: Update fraud report status
router.put("/:id/status", authMiddleware, async (req, res) => {
  try {
    // Check admin permission
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin permission required."
      });
    }

    const { status } = req.body;

    const allowedStatuses = [
      "Submitted",
      "Under Review",
      "Resolved",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report status."
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID."
      });
    }

    const report = await FraudReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Fraud report not found."
      });
    }

    report.status = status;
    await report.save();

    return res.status(200).json({
      success: true,
      message: "Fraud report status updated successfully.",
      report
    });

  } catch (error) {
    console.error("Update Fraud Report Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update fraud report status."
    });
  }
});

module.exports = router;
