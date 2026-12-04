
import { useState, useEffect } from "react";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Lock,
  Moon,
  Save,
  Mail,
  Smartphone
} from "lucide-react";

function Settings() {
  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });

  const [notifications, setNotifications] = useState({
    email: true,
    alerts: true,
    reports: false
  });

  const [security, setSecurity] = useState({
    loginAlerts: true,
    suspiciousActivity: true,
    twoFactor: false
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Backend se settings load karna
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login again to access your settings.");
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/settings",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || data.message || "Unable to load settings.");
        }

        setProfile({
          name: data.profile?.name || "",
          email: data.profile?.email || ""
        });

        setNotifications({
          email: data.settings?.notifications?.email ?? true,
          alerts: data.settings?.notifications?.alerts ?? true,
          reports: data.settings?.notifications?.reports ?? false
        });

        setSecurity({
          loginAlerts: data.settings?.security?.loginAlerts ?? true,
          suspiciousActivity:
            data.settings?.security?.suspiciousActivity ?? true,
          twoFactor:
            data.settings?.security?.twoFactorEnabled ?? false
        });

      } catch (err) {
        console.error("Settings Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Profile input change
  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });

    setSaved(false);
    setError("");
  };

  // Notification aur security toggle
  const handleToggle = (section, key) => {
    if (section === "notifications") {
      setNotifications((prev) => ({
        ...prev,
        [key]: !prev[key]
      }));
    } else {
      if (key === "twoFactor") return;

      setSecurity((prev) => ({
        ...prev,
        [key]: !prev[key]
      }));
    }

    setSaved(false);
    setError("");
  };

  // Backend par settings save karna
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setSaved(false);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login again to save your settings.");
      }

      const response = await fetch(
        "http://localhost:5000/api/settings",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name: profile.name,
            email: profile.email,
            notifications,
            security: {
              loginAlerts: security.loginAlerts,
              suspiciousActivity: security.suspiciousActivity
            },
            appearance: {
              theme: "dark"
            }
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Unable to save settings.");
      }

      // Backend response se updated data set karna
      setProfile({
        name: data.profile.name,
        email: data.profile.email
      });

      setNotifications({
        email: data.settings.notifications.email,
        alerts: data.settings.notifications.alerts,
        reports: data.settings.notifications.reports
      });

      setSecurity({
        loginAlerts: data.settings.security.loginAlerts,
        suspiciousActivity: data.settings.security.suspiciousActivity,
        twoFactor: data.settings.security.twoFactorEnabled
      });

      setSaved(true);

    } catch (err) {
      console.error("Settings Save Error:", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-content settings-page">
        <p>Loading your settings...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-content settings-page">
      <div className="welcome-section">
        <div>
          <h1>Application Settings</h1>
          <p>Manage your profile, notifications and security preferences.</p>
        </div>
        <div className="welcome-icon">
          <SettingsIcon size={30} />
        </div>
      </div>

      <form onSubmit={handleSave}>
        <div className="settings-card">
          <div className="settings-card-heading">
            <User size={21} />
            <div>
              <h2>Profile Information</h2>
              <p>Manage your account details.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                required
              />
            </div>

            <div className="settings-form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <Bell size={21} />
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to receive.</p>
            </div>
          </div>

          <div className="settings-options">
            <div className="settings-option">
              <div className="settings-option-info">
                <Mail size={19} />
                <div>
                  <strong>Email Notifications</strong>
                  <p>Receive updates through email.</p>
                </div>
              </div>
              <button
                type="button"
                className={`settings-toggle ${notifications.email ? "active" : ""}`}
                onClick={() => handleToggle("notifications", "email")}
                aria-label="Toggle email notifications"
                aria-pressed={notifications.email}
              >
                <span></span>
              </button>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <Bell size={19} />
                <div>
                  <strong>Threat Alerts</strong>
                  <p>Get notified about detected threats.</p>
                </div>
              </div>
              <button
                type="button"
                className={`settings-toggle ${notifications.alerts ? "active" : ""}`}
                onClick={() => handleToggle("notifications", "alerts")}
                aria-label="Toggle threat alerts"
                aria-pressed={notifications.alerts}
              >
                <span></span>
              </button>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <FileTextIcon />
                <div>
                  <strong>Report Notifications</strong>
                  <p>Receive updates when reports are generated.</p>
                </div>
              </div>
              <button
                type="button"
                className={`settings-toggle ${notifications.reports ? "active" : ""}`}
                onClick={() => handleToggle("notifications", "reports")}
                aria-label="Toggle report notifications"
                aria-pressed={notifications.reports}
              >
                <span></span>
              </button>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <Shield size={21} />
            <div>
              <h2>Security Preferences</h2>
              <p>Manage your security-related options.</p>
            </div>
          </div>

          <div className="settings-options">
            <div className="settings-option">
              <div className="settings-option-info">
                <Lock size={19} />
                <div>
                  <strong>Login Alerts</strong>
                  <p>Get alerts about account login activity.</p>
                </div>
              </div>
              <button
                type="button"
                className={`settings-toggle ${security.loginAlerts ? "active" : ""}`}
                onClick={() => handleToggle("security", "loginAlerts")}
                aria-label="Toggle login alerts"
                aria-pressed={security.loginAlerts}
              >
                <span></span>
              </button>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <Shield size={19} />
                <div>
                  <strong>Suspicious Activity Alerts</strong>
                  <p>Monitor suspicious account activity.</p>
                </div>
              </div>
              <button
                type="button"
                className={`settings-toggle ${security.suspiciousActivity ? "active" : ""}`}
                onClick={() => handleToggle("security", "suspiciousActivity")}
                aria-label="Toggle suspicious activity alerts"
                aria-pressed={security.suspiciousActivity}
              >
                <span></span>
              </button>
            </div>

            <div className="settings-option">
              <div className="settings-option-info">
                <Smartphone size={19} />
                <div>
                  <strong>Two-Factor Authentication</strong>
                  <p>OTP verification setup is not available yet.</p>
                </div>
              </div>
              <button
                type="button"
                className={`settings-toggle ${security.twoFactor ? "active" : ""}`}
                disabled
                aria-label="Two factor authentication unavailable"
                aria-pressed={security.twoFactor}
                title="OTP verification is required"
              >
                <span></span>
              </button>
            </div>
          </div>
        </div>

        <div className="settings-card settings-theme-card">
          <div className="settings-card-heading">
            <Moon size={21} />
            <div>
              <h2>Appearance</h2>
              <p>Current application theme.</p>
            </div>
          </div>
          <div className="settings-theme-option">
            <Moon size={20} />
            <div>
              <strong>Dark Theme</strong>
              <p>CyberShield AI currently uses dark mode.</p>
            </div>
            <span className="theme-active-label">Active</span>
          </div>
        </div>

        <div className="settings-save-area">
          {saved && (
            <span className="settings-saved-message">
              Settings saved successfully!
            </span>
          )}

          {error && (
            <span
              className="settings-saved-message"
              style={{ color: "#ff5b5b" }}
            >
              {error}
            </span>
          )}

          <button
            type="submit"
            className="settings-save-btn"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}

function FileTextIcon() {
  return <SettingsIcon size={19} />;
}

export default Settings;
