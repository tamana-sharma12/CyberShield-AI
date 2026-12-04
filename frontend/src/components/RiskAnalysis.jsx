
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Activity
} from "lucide-react";

function RiskAnalysis() {
  const [riskLevels, setRiskLevels] = useState([
    { title: "Low Risk", value: 0, color: "low" },
    { title: "Medium Risk", value: 0, color: "medium" },
    { title: "High Risk", value: 0, color: "high" }
  ]);

  const [overallScore, setOverallScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRiskAnalysis = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/scans",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load risk analysis."
          );
        }

        const scans = Array.isArray(data.scans) ? data.scans : [];
        const totalScans = scans.length;

        const highRisk = scans.filter(
          (scan) => scan.riskLevel === "High"
        ).length;

        const mediumRisk = scans.filter(
          (scan) => scan.riskLevel === "Medium"
        ).length;

        const lowRisk = scans.filter(
          (scan) => scan.riskLevel === "Low"
        ).length;

        const getPercentage = (count) =>
          totalScans === 0
            ? 0
            : Math.round((count / totalScans) * 100);

        setRiskLevels([
          {
            title: "Low Risk",
            value: getPercentage(lowRisk),
            color: "low"
          },
          {
            title: "Medium Risk",
            value: getPercentage(mediumRisk),
            color: "medium"
          },
          {
            title: "High Risk",
            value: getPercentage(highRisk),
            color: "high"
          }
        ]);

        const totalRiskScore =
          scans.reduce(
            (sum, scan) => sum + (Number(scan.riskScore) || 0),
            0
          );

        const averageRisk =
          totalScans === 0
            ? 0
            : Math.round(totalRiskScore / totalScans);

        setOverallScore(averageRisk);
      } catch (err) {
        setError(err.message || "Unable to load risk analysis.");
      } finally {
        setLoading(false);
      }
    };

    fetchRiskAnalysis();
  }, []);

  const riskLabel =
    overallScore >= 60
      ? "High Risk Level"
      : overallScore >= 30
      ? "Moderate Risk Level"
      : "Low Risk Level";

  const RiskIcon =
    overallScore >= 60 ? AlertTriangle : ShieldAlert;

  return (
    <section className="risk-section">
      <div className="risk-heading">
        <div>
          <h2>Security Risk Analysis</h2>
          <p>Overview of detected security risks.</p>
        </div>

        <Activity size={22} color="#a18aff" />
      </div>

      <div className="overall-risk">
        <div className="risk-score">
          <span>Overall Risk Score</span>

          <h1>
            {loading ? "..." : overallScore}
            <span>/100</span>
          </h1>

          <p>{loading ? "Calculating..." : riskLabel}</p>
        </div>

        <div className="risk-status-icon">
          <RiskIcon size={35} />
        </div>
      </div>

      {loading ? (
        <p>Loading risk analysis...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="risk-progress-list">
          {riskLevels.map((risk, index) => (
            <div className="risk-progress-item" key={index}>
              <div className="risk-progress-info">
                <span>{risk.title}</span>
                <span>{risk.value}%</span>
              </div>

              <div className="progress-track">
                <div
                  className={`progress-fill ${risk.color}`}
                  style={{ width: `${risk.value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="risk-footer">
        <ShieldCheck size={17} />
        <span>AI-based security monitoring enabled</span>
      </div>
    </section>
  );
}

export default RiskAnalysis;
