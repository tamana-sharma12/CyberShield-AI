
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

// GET: Logged-in user ki profile aur settings fetch karna
router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      profile: {
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role,
        createdAt: user.createdAt
      },
      settings: user.settings
    });

  } catch (error) {
    console.error("Get Settings Error:", error);

    res.status(500).json({
      error: "Unable to fetch settings"
    });
  }
});

// PUT: Profile aur settings update karna
router.put("/", authMiddleware, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      notifications,
      security,
      appearance
    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    // Profile update
    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          error: "Valid name is required"
        });
      }

      user.name = name.trim();
    }

    if (email !== undefined) {
      if (
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ) {
        return res.status(400).json({
          error: "Valid email address is required"
        });
      }

      user.email = email.trim().toLowerCase();
    }

    if (phone !== undefined) {
      if (typeof phone !== "string") {
        return res.status(400).json({
          error: "Invalid phone number"
        });
      }

      user.phone = phone.trim();
    }

    // Notification preferences
    if (notifications !== undefined) {
      const allowedKeys = ["email", "alerts", "reports"];

      for (const key of allowedKeys) {
        if (notifications[key] !== undefined) {
          if (typeof notifications[key] !== "boolean") {
            return res.status(400).json({
              error: `Invalid notification setting: ${key}`
            });
          }

          user.settings.notifications[key] = notifications[key];
        }
      }
    }

    // Security preferences
    if (security !== undefined) {
      const allowedKeys = [
        "loginAlerts",
        "suspiciousActivity",
        "twoFactorEnabled"
      ];

      for (const key of allowedKeys) {
        if (security[key] !== undefined) {
          if (typeof security[key] !== "boolean") {
            return res.status(400).json({
              error: `Invalid security setting: ${key}`
            });
          }

          if (key === "twoFactorEnabled" && security[key] === true) {
            return res.status(400).json({
              error: "Two-factor authentication requires OTP verification and is not available yet."
            });
          }

          user.settings.security[key] = security[key];
        }
      }
    }

    // Appearance preferences
    if (appearance !== undefined) {
      if (!appearance || !["dark", "light"].includes(appearance.theme)) {
        return res.status(400).json({
          error: "Invalid theme"
        });
      }

      user.settings.appearance.theme = appearance.theme;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile and settings updated successfully",
      profile: {
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role,
        createdAt: user.createdAt
      },
      settings: user.settings
    });

  } catch (error) {
    console.error("Update Settings Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        error: "This email address is already registered"
      });
    }

    res.status(500).json({
      error: "Unable to update settings"
    });
  }
});

module.exports = router;
