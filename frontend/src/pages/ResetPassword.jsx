
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Shield, Lock, ArrowLeft, CheckCircle } from "lucide-react";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/reset-password/${token}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed.");
      }

      setSuccess(true);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow auth-glow-one"></div>
      <div className="auth-glow auth-glow-two"></div>

      <Link to="/" className="auth-logo">
        <div className="landing-logo-icon">
          <Shield size={25} />
        </div>
        <span>CyberShield <strong>AI</strong></span>
      </Link>

      <div className="forgot-password-card">
        <div className="auth-security-icon">
          <Lock size={60} />
        </div>

        <h2>Reset Password</h2>

        {success ? (
          <div className="forgot-success">
            <CheckCircle size={35} />
            <p>Your password has been reset successfully!</p>
            <button
              className="auth-submit-btn"
              onClick={() => navigate("/login")}
            >
              Go to Login
            </button>
          </div>
        ) : (
          <>
            <p>Enter your new password below.</p>

            <form onSubmit={handleSubmit}>
              <div className="auth-input-group">
                <label>New Password</label>
                <div className="auth-input-wrapper">
                  <Lock size={19} />
                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label>Confirm Password</label>
                <div className="auth-input-wrapper">
                  <Lock size={19} />
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    minLength={8}
                    required
                  />
                </div>
              </div>

              {error && (
                <p style={{ color: "#ff5555", marginBottom: "15px" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          </>
        )}

        {!success && (
          <Link to="/login" className="forgot-back-link">
            <ArrowLeft size={17} />
            Back to Login
          </Link>
        )}
      </div>

      <div className="auth-footer">
        © 2026 CyberShield AI. All rights reserved.
      </div>
    </div>
  );
}

export default ResetPassword;
