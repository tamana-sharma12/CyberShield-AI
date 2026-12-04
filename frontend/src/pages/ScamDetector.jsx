
import { useState } from "react";
import {
  ShieldAlert,
  ScanSearch,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Info,
  ShieldCheck,
  Loader2
} from "lucide-react";

function ScamDetector() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClear = () => {
    setMessage("");
    setResult(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!message.trim()) {
      setError("Please enter a message to analyze.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login first.");
      }

      const response = await fetch(
        "http://localhost:5000/api/scam/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ message })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to analyze the message."
        );
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message || "Unable to analyze the message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-content scam-detector-page">

      {/* Page Heading */}
      <div className="welcome-section">
        <div>
          <h1>AI Scam Detector</h1>
          <p>
            Analyze suspicious messages and identify potential scams.
          </p>
        </div>
      </div>

      {/* Message Scanner */}
      <div className="scanner-card">

        <div className="scanner-heading">
          <div className="scanner-icon">
            <ShieldAlert size={25} />
          </div>

          <div>
            <h2>Message Security Scanner</h2>
            <p>
              Paste a suspicious SMS, WhatsApp, or social media message.
            </p>
          </div>
        </div>

        <label htmlFor="scam-message">
          Enter Your Message
        </label>

        <textarea
          id="scam-message"
          rows="7"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste your suspicious message here..."
        />

        <div className="scanner-actions">
          <button
            className="clear-btn"
            onClick={handleClear}
            disabled={loading}
          >
            <RotateCcw size={16} />
            Clear
          </button>

          <button
            className="scan-btn"
            onClick={handleAnalyze}
            disabled={loading || !message.trim()}
          >
            {loading ? (
              <>
                <Loader2 size={16} />
                Analyzing...
              </>
            ) : (
              <>
                <ScanSearch size={16} />
                Analyze Message
              </>
            )}
          </button>
        </div>

        <div className="scanner-note">
          <Info size={15} />
          <span>Your message will be checked for suspicious patterns.</span>
        </div>

        {error && (
          <p className="email-error">{error}</p>
        )}

      </div>

      {/* Loading */}
      {loading && (
        <div className="analysis-result">
          <div className="result-heading">
            <div>
              <h2>Analysis in Progress</h2>
              <p>Gemini AI is checking your message...</p>
            </div>
          </div>
        </div>
      )}

      {/* Real AI Result */}
      {result && (
        <div className="analysis-result">

          <div className="result-heading">
            <div>
              <h2>Analysis Result</h2>
              <p>Your message has been analyzed by Gemini AI.</p>
            </div>

            <span className="demo-badge">
              AI ANALYSIS
            </span>
          </div>

          <div className="result-overview">

            {/* Risk Score */}
            <div className="risk-score-card">
              <h3>{result.riskScore}/100</h3>
              <span>AI Risk Score</span>
              <strong>{result.riskLevel} Risk</strong>
            </div>

            {/* Risk Details */}
            <div className="risk-details">
              <h3>{result.verdict}</h3>

              <p>
                {result.explanation}
              </p>

              <div className="risk-progress">
                <div
                  className="risk-progress-fill"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, Number(result.riskScore) || 0)
                    )}%`
                  }}
                />
              </div>

              <span>
                Risk Level: {result.riskLevel}
              </span>
            </div>

          </div>

          {/* Result Information */}
          <div className="result-sections">

            <div className="result-info-card">
              <h3>
                <AlertTriangle size={17} />
                Suspicious Indicators
              </h3>

              <p>
                {result.indicators?.length
                  ? result.indicators
                      .map((item, index) => `${index + 1}. ${item}`)
                      .join(" • ")
                  : "No suspicious indicators identified."}
              </p>
            </div>

            <div className="result-info-card">
              <h3>
                <Info size={17} />
                AI Explanation
              </h3>

              <p>{result.explanation}</p>
            </div>

            <div className="result-info-card">
              <h3>
                <CheckCircle size={17} />
                Safety Recommendations
              </h3>

              <p>
                {result.recommendations?.length
                  ? result.recommendations
                      .map((item, index) => `${index + 1}. ${item}`)
                      .join(" • ")
                  : "No recommendations available."}
              </p>
            </div>

          </div>

          <div className="result-disclaimer">
            <ShieldCheck size={18} />
            <span>
              AI-generated assessment is not a guarantee.
              Always verify suspicious messages independently.
            </span>
          </div>

        </div>
      )}

    </div>
  );
}

export default ScamDetector;
