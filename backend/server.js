const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const securityRoutes = require("./routes/securityRoutes");
const scamRoutes = require("./routes/scamRoutes");
const linkRoutes = require("./routes/linkRoutes");
const scanRoutes = require("./routes/scanRoutes");
const assistantRoutes = require("./routes/assistantRoutes");
const fraudReportRoutes = require("./routes/fraudReportRoutes");
const emailRoutes = require("./routes/emailRoutes");
const screenshotRoutes = require("./routes/screenshotRoutes");
const riskRoutes = require("./routes/riskRoutes");
const settingsRoutes = require("./routes/settingsRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// MongoDB Connection
connectDB();

// Authentication Routes
app.use("/api/auth", authRoutes);
app.use("/api/security", securityRoutes);
app.use("/api/scam", scamRoutes);
app.use("/api/link", linkRoutes);
app.use("/api/scans", scanRoutes);
app.use("/api/assistant", assistantRoutes);
app.use("/api/fraud-reports", fraudReportRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/screenshot", screenshotRoutes);
app.use("/api/risk", riskRoutes);

// Settings Routes
app.use("/api/settings", settingsRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("CyberShield AI Backend is Running!");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
