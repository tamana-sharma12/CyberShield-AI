
import { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Calendar,
  Clock,
  Edit,
  Save,
  X,
  Camera
} from "lucide-react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    role: "user",
    createdAt: null
  });

  const [formData, setFormData] = useState(profile);

  // Backend se actual profile fetch karna
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login again.");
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
          throw new Error(
            data.error || data.message || "Unable to load profile."
          );
        }

        const actualProfile = {
          name: data.profile?.name || "",
          email: data.profile?.email || "",
          phone: data.profile?.phone || "",
          role: data.profile?.role || "user",
          createdAt: data.profile?.createdAt || null
        };

        setProfile(actualProfile);
        setFormData(actualProfile);

      } catch (err) {
        console.error("Profile Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
    setSuccess("");
  };

  // Backend par profile save karna
  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (!formData.name.trim() || !formData.email.trim()) {
        throw new Error("Name and email are required.");
      }

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login again.");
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
            name: formData.name,
            email: formData.email,
            phone: formData.phone
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to update profile."
        );
      }

      const updatedProfile = {
        name: data.profile.name,
        email: data.profile.email,
        phone: data.profile.phone || "",
        role: data.profile.role || "user",
        createdAt: data.profile.createdAt || profile.createdAt
      };

      setProfile(updatedProfile);
      setFormData(updatedProfile);
      setIsEditing(false);
      setSuccess("Profile updated successfully!");

    } catch (err) {
      console.error("Profile Update Error:", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
    setError("");
    setSuccess("");
  };

  const memberSince = profile.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
      })
    : "Not available";

  const formattedRole =
    profile.role.charAt(0).toUpperCase() + profile.role.slice(1);

  if (loading) {
    return (
      <div className="profile-page">
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-page-heading">
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>

        {!isEditing ? (
          <button
            className="profile-edit-btn"
            onClick={() => {
              setIsEditing(true);
              setSuccess("");
              setError("");
            }}
          >
            <Edit size={17} />
            Edit Profile
          </button>
        ) : (
          <div className="profile-edit-actions">
            <button
              className="profile-cancel-btn"
              onClick={handleCancel}
              disabled={saving}
            >
              <X size={17} />
              Cancel
            </button>

            <button
              className="profile-save-btn"
              onClick={handleSave}
              disabled={saving}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </div>

      {error && (
        <p style={{ color: "#ff5b5b", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      {success && (
        <p style={{ color: "#00d68f", marginBottom: "15px" }}>
          {success}
        </p>
      )}

      <div className="profile-main-card">
        <div className="profile-cover"></div>

        <div className="profile-main-content">
          <div className="profile-large-avatar">
            <ShieldCheck size={48} />
            <span className="profile-camera-icon">
              <Camera size={15} />
            </span>
          </div>

          <div className="profile-main-info">
            <h2>{profile.name}</h2>
            <p>{formattedRole}</p>
            <span className="profile-active-status">
              <span></span> Active Account
            </span>
          </div>
        </div>
      </div>

      <div className="profile-content-grid">
        <div className="profile-info-card">
          <h3>Personal Information</h3>
          <p className="profile-card-subtitle">
            Your personal account details
          </p>

          <div className="profile-field">
            <label><User size={16} /> Full Name</label>

            {isEditing ? (
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            ) : (
              <p>{profile.name}</p>
            )}
          </div>

          <div className="profile-field">
            <label><Mail size={16} /> Email Address</label>

            {isEditing ? (
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            ) : (
              <p>{profile.email}</p>
            )}
          </div>

          <div className="profile-field">
            <label><Phone size={16} /> Phone Number</label>

            {isEditing ? (
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            ) : (
              <p>{profile.phone || "Not provided"}</p>
            )}
          </div>

          <div className="profile-field">
            <label><ShieldCheck size={16} /> Account Role</label>
            <p>{formattedRole}</p>
          </div>
        </div>

        <div className="profile-info-card">
          <h3>Account Information</h3>
          <p className="profile-card-subtitle">
            Your account activity and status
          </p>

          <div className="account-info-item">
            <div className="account-info-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <span>Account Status</span>
              <strong className="account-active-text">Active</strong>
            </div>
          </div>

          <div className="account-info-item">
            <div className="account-info-icon">
              <Calendar size={20} />
            </div>
            <div>
              <span>Member Since</span>
              <strong>{memberSince}</strong>
            </div>
          </div>

          <div className="account-info-item">
            <div className="account-info-icon">
              <Clock size={20} />
            </div>
            <div>
              <span>Last Login</span>
              <strong>Not recorded yet</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
