import { useState } from "react";
import {
  Activity,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Loader2
} from "lucide-react";
function RiskAnalyzer() {
  const [result, setResult] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleAnalyze = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please login again to analyze security risk.");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setResult(null);
      setStatistics(null);
      const response = await fetch(
        "http://localhost:5000/api/risk/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.message || "Unable to analyze security risk."
        );
      }
      setResult(data.result);
      setStatistics(data.statistics);
    } catch (err) {
      setError(
        err.message || "Unable to analyze security risk right now."
      );
    } finally {
      setLoading(false);
    }
  };
  const handleReset = () => {
    setResult(null);
    setStatistics(null);
    setError("");
  };
  const handleRiskClass = (riskLevel) => {
    if (riskLevel === "High") return "danger";
    if (riskLevel === "Medium") return "warning";
    return "safe";
  };
  return (
    <div className="dashboard-content risk-analyzer-page">
      <div className="welcome-section">
        <div>
          <h1>AI Risk Analyzer</h1>
          <p>
            Monitor security risks and understand your digital threat exposure.
          </p>
        </div>
        <div className="welcome-icon">
          <Activity size={30} />
        </div>
      </div>
      <div className="risk-analyzer-intro">
        <div className="risk-intro-icon">
          <ShieldAlert size={26} />
        </div>
        <div>
          <h2>Security Risk Assessment</h2>
          <p>
            Analyze your actual security scan history and get an AI-powered risk assessment.
          </p>
        </div>
      </div>
      <div className="risk-analyzer-actions">
        <button
          className="scan-btn"
          onClick={handleAnalyze}
          disabled={loading}
          type="button"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Activity size={18} />
              Analyze Security Risk
            </>
          )}
        </button>

        <button className="clear-btn"onClick={handleReset}disabled={loading}type="button">
          <RefreshCw size={17} />
          Reset
        </button>
      </div>

      {error && (
        <p className="email-error">{error}</p>
      )}

      {loading && (
        <div className="risk-analyzer-intro">
          <Loader2 size={22} className="spin" />
          <p>AI is analyzing your security scan history. Please wait...</p>
        </div>
      )}

      {result && statistics && (
        <div className="risk-analysis-content">

          <div className="risk-result-header">
            <div>
              <h2>Security Risk Overview</h2>
              <p>
                AI assessment based on your actual saved security scans.
              </p>
            </div>

            <span className="demo-badge">AI ANALYSIS</span>
          </div>

          <div className="risk-main-card">

            <div className="risk-main-score">
              <div className={`risk-circle ${handleRiskClass(result.riskLevel)}`}>
                <div>
                  <strong>{result.overallRiskScore}</strong>
                  <span>/100</span>
                </div>
              </div>

              <h3>{result.riskLevel} Risk</h3>
              <p>AI Overall Risk Score</p>
            </div>

            <div className="risk-main-details">
              <h3>AI Security Assessment</h3>

              <p>{result.assessment}</p>

              <div className="risk-progress">
                <div
                  className="risk-progress-fill"
                  style={{
                    width: `${result.overallRiskScore}%`
                  }}
                ></div>
              </div>

              <span>
                Overall risk score: {result.overallRiskScore}/100
              </span>
            </div>

          </div>

          <div className="risk-breakdown-grid">

            <div className="risk-breakdown-card low">
              <ShieldCheck size={25} />
              <h3>{statistics.lowPercentage}%</h3>
              <strong>Low Risk</strong>
              <p>{statistics.lowRisk} low-risk scans</p>
            </div>

            <div className="risk-breakdown-card medium">
              <AlertTriangle size={25} />
              <h3>{statistics.mediumPercentage}%</h3>
              <strong>Medium Risk</strong>
              <p>{statistics.mediumRisk} medium-risk scans</p>
            </div>

            <div className="risk-breakdown-card high">
              <ShieldAlert size={25} />
              <h3>{statistics.highPercentage}%</h3>
              <strong>High Risk</strong>
              <p>{statistics.highRisk} high-risk scans</p>
            </div>

          </div>

          <div className="risk-analyzer-intro">
            <div className="risk-intro-icon">
              <Activity size={25} />
            </div>

            <div>
              <h2>Scan Statistics</h2>
              <p>
                Total Scans: {statistics.totalScans}
                {" | "}
                Average Risk Score: {statistics.averageRiskScore}/100
              </p>
            </div>
          </div>

          <div className="risk-recommendations">
            <h2>
              <ShieldCheck size={21} />
              AI Security Recommendations
            </h2>

            <ul>
              {result.recommendations.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="result-disclaimer">
            <ShieldAlert size={17} />
            This assessment is based on your saved scan history. It does not represent a complete security audit of your devices or accounts.
          </div>

        </div>
      )}

    </div>
  );
}

export default RiskAnalyzer;
