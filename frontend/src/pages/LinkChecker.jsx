
import { useState } from "react";
import {
  Link,
  ShieldAlert,
  ScanSearch,
  RotateCcw,
  Globe,
  AlertTriangle,
  Info,
  ShieldCheck,
  ExternalLink,
  Loader2
} from "lucide-react";

function LinkChecker() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClear = () => {
    setUrl("");
    setResult(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError("Please enter a website URL.");
      return;
    }

    let formattedUrl;

    try {
      formattedUrl = /^https?:\/\//i.test(url.trim())
        ? url.trim()
        : `https://${url.trim()}`;

      const parsedUrl = new URL(formattedUrl);

      if (
        !["http:", "https:"].includes(parsedUrl.protocol) ||
        !parsedUrl.hostname.includes(".")
      ) {
        throw new Error("Invalid URL");
      }

      formattedUrl = parsedUrl.href;
    } catch {
      setError("Please enter a valid website URL.");
      setResult(null);
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again to analyze a website.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
        "http://localhost:5000/api/link/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            url: formattedUrl,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to analyze website.");
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err.message || "Unable to analyze this website right now."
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
    <div className="dashboard-content link-checker-page">

      {/* PAGE HEADER */}
      <div className="welcome-section">
        <div>
          <h1>AI Link Checker</h1>
          <p>
            Check suspicious website links and identify potential online threats.
          </p>
        </div>

        <div className="welcome-icon">
          <Link size={30} />
        </div>
      </div>

      {/* LINK SCANNER */}
      <div className="link-scanner-card">

        <div className="link-scanner-heading">
          <div className="scanner-icon">
            <Globe size={24} />
          </div>

          <div>
            <h2>Website Security Scanner</h2>
            <p>
              Enter a website URL to check its potential security risks.
            </p>
          </div>
        </div>

        <label htmlFor="website-url">Enter Website URL</label>

        <div className="url-input-box">
          <Globe size={20} />

          <input
            id="website-url"
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setResult(null);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading) handleAnalyze();
            }}
            placeholder="https://example.com"
            disabled={loading}
          />
        </div>

        {error && (
          <p className="url-error">{error}</p>
        )}

        <div className="link-scanner-actions">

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
            disabled={!url.trim() || loading}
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
                Check Website
              </>
            )}
          </button>

        </div>

        <p className="scanner-note">
          <ShieldAlert size={15} />
          Never enter passwords, OTPs, or personal information on suspicious websites.
        </p>

      </div>

      {/* REAL AI RESULT */}
      {result && (
        <div className="analysis-result">

          <div className="result-heading">
            <div>
              <h2>Website Analysis Result</h2>
              <p>AI-powered URL security assessment.</p>
            </div>

            <span className="demo-badge">AI ANALYSIS</span>
          </div>

          <div className="checked-url">
            <Globe size={20} />

            <div>
              <span>Submitted Website</span>
              <p>{url}</p>
            </div>

            <ExternalLink size={18} />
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
              <h3>Website Security Assessment</h3>

              <p>
                {result.explanation}
              </p>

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
            This is an AI-based URL assessment, not a complete technical website security scan.
          </div>

        </div>
      )}

    </div>
  );
}

export default LinkChecker;
