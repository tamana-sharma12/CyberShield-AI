
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Shield,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const passwordStrength = () => {
    if (password.length < 6) return "Weak";

    if (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    ) {
      return "Strong";
    }

    return "Medium";
  };

  const passwordMatch = () => {
    if (!confirmPassword) return "";

    return password === confirmPassword
      ? "Passwords match"
      : "Passwords do not match";
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.message || "Unable to connect to the server."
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

      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-security-icon">
            <ShieldCheck size={85} />
          </div>

          <span className="auth-label">
            JOIN THE SECURITY COMMUNITY
          </span>

          <h1>
            Create Your <span>Secure Account</span>
          </h1>

          <p>
            Protect your digital world with intelligent cybersecurity
            tools. Create your account and start your security journey.
          </p>

          <div className="auth-security-status">
            <span></span>
            Your digital safety matters
          </div>
        </div>

        <div className="auth-form-card">
          <div className="auth-form-heading">
            <h2>Create Account</h2>
            <p>Register to get started with CyberShield AI</p>
          </div>

          <form onSubmit={handleRegister}>
            <div className="auth-input-group">
              <label>Full Name</label>

              <div className="auth-input-wrapper">
                <User size={19} />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-input-group">
              <label>Email Address</label>

              <div className="auth-input-wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-input-group">
              <label>Password</label>

              <div className="auth-input-wrapper">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {password.length > 0 && (
              <div
                className={`password-strength ${passwordStrength().toLowerCase()}`}
              >
                <div className="strength-track">
                  <div className="strength-fill"></div>
                </div>

                <span>
                  Password Strength: {passwordStrength()}
                </span>
              </div>
            )}

            <div className="auth-input-group">
              <label>Confirm Password</label>

              <div className="auth-input-wrapper">
                <Lock size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {confirmPassword.length > 0 && (
              <p
                className={`password-match ${
                  password === confirmPassword
                    ? "match-success"
                    : "match-error"
                }`}
              >
                {passwordMatch()}
              </p>
            )}

            {error && (
              <p
                style={{
                  color: "#ff5555",
                  fontSize: "13px",
                  marginTop: "12px"
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <p className="auth-register-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>

          <div className="auth-safe-note">
            <ShieldCheck size={16} />
            Your security is our priority
          </div>
        </div>
      </div>

      <div className="auth-footer">
        © 2026 CyberShield AI. All rights reserved.
      </div>
    </div>
  );
}

export default Register;
