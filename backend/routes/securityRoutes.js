const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

// Protected Security API Test
router.get("/test", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "CyberShield Security API is protected.",
    user: req.user
  });
});

module.exports = router;