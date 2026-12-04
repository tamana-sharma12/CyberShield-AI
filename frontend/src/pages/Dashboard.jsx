
import { useEffect, useState } from "react";
import ThreatActivity from "../components/ThreatActivity";
import RiskAnalysis from "../components/RiskAnalysis";
import QuickScan from "../components/QuickScan";
import {
  ShieldCheck,
  ShieldAlert,
  ScanSearch,
  AlertTriangle,
  TrendingUp
} from "lucide-react";

function Dashboard() {
  const [scanStats, setScanStats] = useState({
    totalScans: 0,
    threatsDetected: 0,
    safeScans: 0,
    highRisk: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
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
          throw new Error(data.message || "Unable to fetch scan data.");
        }

        const scans = data.scans || [];

        const highRisk = scans.filter(
          (scan) => scan.riskLevel === "High"
        ).length;

        const mediumRisk = scans.filter(
          (scan) => scan.riskLevel === "Medium"
        ).length;

        const safeScans = scans.filter(
          (scan) => scan.riskLevel === "Low"
        ).length;

        setScanStats({
          totalScans: scans.length,
          threatsDetected: highRisk + mediumRisk,
          safeScans,
          highRisk
        });

      } catch (error) {
        console.error("Dashboard Data Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Scans",
      value: scanStats.totalScans,
      change: "All time",
      icon: ScanSearch,
      color: "purple",
      description: "Total security scans"
    },
    {
      title: "Threats Detected",
      value: scanStats.threatsDetected,
      change: "High + Medium",
      icon: ShieldAlert,
      color: "red",
      description: "Potential threats found"
    },
    {
      title: "Safe Scans",
      value: scanStats.safeScans,
      change: "Low Risk",
      icon: ShieldCheck,
      color: "green",
      description: "No major threats detected"
    },
    {
      title: "High Risk Alerts",
      value: scanStats.highRisk,
      change: "High Risk",
      icon: AlertTriangle,
      color: "orange",
      description: "High-risk items flagged"
    }
  ];

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <div>
          <h1>Welcome to CyberShield AI</h1>
          <p>
            Your intelligent digital security monitoring center.
          </p>
        </div>

        <div className="protection-badge">
          <ShieldCheck size={18} />
          Protection Active
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Security Overview</h2>
          <p>Monitor your security activity and threat statistics.</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={index}>
              <div className="stat-top">
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={23} />
                </div>

                <span className="stat-change">
                  <TrendingUp size={13} />
                  {item.change}
                </span>
              </div>

              <h3>
                {loading ? "..." : item.value.toLocaleString("en-IN")}
              </h3>

              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          );
        })}
      </div>

      <ThreatActivity />
      <RiskAnalysis />
      <QuickScan />
    </div>
  );
}

export default Dashboard;
