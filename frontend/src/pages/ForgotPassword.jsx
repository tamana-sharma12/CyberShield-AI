
import { useState } from "react";
import { Link } from "react-router-dom";
import { Shield, Mail, ArrowLeft, ArrowRight } from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Request failed.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err.message || "Unable to process request. Please try again."
      );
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
          <Mail size={65} />
        </div>

        <h2>Forgot Password?</h2>

        <p>
          Enter your registered email address. We will send
          you a secure password reset link.
        </p>

        {submitted ? (
          <div className="forgot-success">
            <p>
              If an account exists with this email, a password
              reset link has been sent.
            </p>
            <p>Please check your inbox and spam folder.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <label>Email Address</label>

              <div className="auth-input-wrapper">
                <Mail size={19} />
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
              {loading ? "Sending..." : "Submit Request"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>
        )}

        <Link to="/login" className="forgot-back-link">
          <ArrowLeft size={17} />
          Back to Login
        </Link>
      </div>

      <div className="auth-footer">
        © 2026 CyberShield AI. All rights reserved.
      </div>
    </div>
  );
}

export default ForgotPassword;
