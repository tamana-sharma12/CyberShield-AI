const express = require("express");
const router = express.Router();

const Scan = require("../models/Scan");
const authMiddleware = require("../middleware/authMiddleware");

// Save Scan History
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      message,
      riskScore,
      riskLevel,
      verdict,
      indicators,
      explanation,
      recommendations,
    } = req.body;

    if (!message || riskScore === undefined || !riskLevel || !verdict) {
      return res.status(400).json({
        success: false,
        message: "Required scan details are missing.",
      });
    }

    const scan = await Scan.create({
      userId: req.user.id,
      message,
      riskScore,
      riskLevel,
      verdict,
      indicators,
      explanation,
      recommendations,
    });

    return res.status(201).json({
      success: true,
      message: "Scan history saved successfully.",
      scan,
    });
  } catch (error) {
    console.error("Save Scan Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save scan history.",
    });
  }
});

// Get Logged-in User's Scan History
router.get("/", authMiddleware, async (req, res) => {
  try {
    const scans = await Scan.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalScans: scans.length,
      scans,
    });
  } catch (error) {
    console.error("Fetch Scan History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch scan history.",
    });
  }
});

module.exports = router;