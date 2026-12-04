
import { useState } from "react";
import {
  Mail,
  ShieldAlert,
  ScanSearch,
  RotateCcw,
  AlertTriangle,
  Info,
  ShieldCheck,
  Loader2
} from "lucide-react";

function EmailDetector() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClear = () => {
    setEmail("");
    setResult(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!email.trim()) {
      setError("Please enter an email message.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again to analyze an email.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
        "http://localhost:5000/api/email/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to analyze this email."
        );
      }

      setResult(data.result);

    } catch (err) {
      setError(
        err.message || "Unable to analyze this email right now."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRiskClass = (riskLevel) => {
    if (riskLevel === "High") return "danger";
    if (riskLevel === "Medium") return "warning";
    return "safe";
  };

  return (
    <div className="dashboard-content email-detector-page">

      <div className="welcome-section">
        <div>
          <h1>AI Email Fraud Detector</h1>
          <p>
            Analyze suspicious emails and identify potential phishing attempts.
          </p>
        </div>

        <div className="welcome-icon">
          <Mail size={30} />
        </div>
      </div>

      <div className="email-scanner-card">

        <div className="email-scanner-heading">
          <div className="scanner-icon">
            <Mail size={24} />
          </div>

          <div>
            <h2>Email Security Scanner</h2>
            <p>
              Paste an email message below to check potential fraud indicators.
            </p>
          </div>
        </div>

        <label htmlFor="email-message">Paste Email Content</label>

        <textarea
          id="email-message"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setResult(null);
            setError("");
          }}
          placeholder="Paste the suspicious email content here..."
          disabled={loading}
        />

        {error && <p className="email-error">{error}</p>}

        <div className="email-scanner-actions">
          <button
            className="clear-btn"
            onClick={handleClear}
            type="button"
            disabled={loading}
          >
            <RotateCcw size={17} />
            Clear
          </button>

          <button
            className="scan-btn"
            onClick={handleAnalyze}
            disabled={!email.trim() || loading}
            type="button"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="spin" />
                Analyzing...
              </>
            ) : (
              <>
                <ScanSearch size={18} />
                Analyze Email
              </>
            )}
          </button>
        </div>

        <p className="scanner-note">
          <ShieldAlert size={15} />
          Never share passwords, OTPs, or confidential information.
        </p>
      </div>

      {result && (
        <div className="analysis-result">

          <div className="result-heading">
            <div>
              <h2>Email Analysis Result</h2>
              <p>AI-powered email security assessment.</p>
            </div>

            <span className="demo-badge">AI ANALYSIS</span>
          </div>

          <div className="result-overview">

            <div className={`risk-score-card ${handleRiskClass(result.riskLevel)}`}>
              {result.riskLevel === "High" ? (
                <AlertTriangle size={25} />
              ) : (
                <ShieldCheck size={25} />
              )}

              <h3>{result.riskScore}/100</h3>
              <span>AI Risk Score</span>
              <strong>{result.riskLevel} Risk</strong>
            </div>

            <div className="risk-details">
              <h3>Email Security Assessment</h3>

              <p>{result.explanation}</p>

              <div className="risk-progress">
                <div
                  className="risk-progress-fill"
                  style={{
                    width: `${result.riskScore}%`
                  }}
                ></div>
              </div>

              <span>Verdict: {result.verdict}</span>
            </div>

          </div>

          <div className="result-sections">

            <div className="result-info-card">
              <h3>
                <AlertTriangle size={19} />
                Risk Indicators
              </h3>

              {result.indicators?.length > 0 ? (
                <ul>
                  {result.indicators.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>No specific risk indicators reported.</p>
              )}
            </div>

            <div className="result-info-card">
              <h3>
                <Info size={19} />
                Security Explanation
              </h3>

              <p>{result.explanation}</p>
            </div>

            <div className="result-info-card">
              <h3>
                <ShieldCheck size={19} />
                Safety Recommendations
              </h3>

              {result.recommendations?.length > 0 ? (
                <ul>
                  {result.recommendations.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>No recommendations available.</p>
              )}
            </div>

          </div>

          <div className="result-disclaimer">
            <ShieldCheck size={17} />
            This is an AI-based email assessment. Sender identity and links have not been independently verified.
          </div>

        </div>
      )}

    </div>
  );
}

export default EmailDetector;
