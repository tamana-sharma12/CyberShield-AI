
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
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
            YOUR DIGITAL SAFETY PARTNER
          </span>

          <h1>
            Welcome Back to
            <span> CyberShield AI</span>
          </h1>

          <p>
            Access your security dashboard and explore intelligent
            cybersecurity tools to understand potential online threats.
          </p>

          <div className="auth-security-status">
            <span></span>
            Your security journey starts here
          </div>
        </div>

        <div className="auth-form-card">
          <div className="auth-form-heading">
            <h2>Welcome Back!</h2>
            <p>Login to access your account</p>
          </div>

          <form onSubmit={handleLogin}>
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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="auth-eye-btn"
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

            <div className="auth-forgot-row">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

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
              {loading ? "Logging in..." : "Login to Account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <p className="auth-register-text">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>

          <div className="auth-safe-note">
            <ShieldCheck size={16} />
            Secure access to your CyberShield AI account
          </div>
        </div>
      </div>

      <div className="auth-footer">
        © 2026 CyberShield AI. All rights reserved.
      </div>
    </div>
  );
}

export default Login;
