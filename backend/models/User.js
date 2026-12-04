
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    // Password Reset Fields
    resetPasswordToken: {
      type: String,
      default: null,
    },

    resetPasswordExpires: {
      type: Date,
      default: null,
    },

    role: {
      type: String,
      default: "user",
    },

    // User Settings
    settings: {
      notifications: {
        email: {
          type: Boolean,
          default: true,
        },
        alerts: {
          type: Boolean,
          default: true,
        },
        reports: {
          type: Boolean,
          default: false,
        },
      },

      security: {
        loginAlerts: {
          type: Boolean,
          default: true,
        },
        suspiciousActivity: {
          type: Boolean,
          default: true,
        },
        twoFactorEnabled: {
          type: Boolean,
          default: false,
        },
      },

      appearance: {
        theme: {
          type: String,
          enum: ["dark", "light"],
          default: "dark",
        },
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
