
import { useEffect, useState } from "react";
import {
  ShieldAlert,
  Link,
  Mail,
  MessageSquareWarning,
  Clock,
  ShieldCheck
} from "lucide-react";

function ThreatActivity() {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchThreats = async () => {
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
          throw new Error(data.message || "Unable to load recent activity.");
        }

        const scans = Array.isArray(data.scans) ? data.scans : [];

        const recentScans = scans.slice(0, 5).map((scan) => {
          const scanType = scan.scanType || "Security Scan";
          const normalizedType = scanType.toLowerCase();

          let Icon = ShieldAlert;

          if (normalizedType.includes("email")) {
            Icon = Mail;
          } else if (
            normalizedType.includes("url") ||
            normalizedType.includes("website") ||
            normalizedType.includes("link")
          ) {
            Icon = Link;
          } else if (
            normalizedType.includes("message") ||
            normalizedType.includes("sms")
          ) {
            Icon = MessageSquareWarning;
          }

          const risk = scan.riskLevel || "Low";

          return {
            title: scan.message || "Security Scan",
            type: scanType,
            time: new Date(scan.createdAt).toLocaleString(),
            risk: `${risk} Risk`,
            status:
              risk === "High"
                ? "danger"
                : risk === "Medium"
                ? "warning"
                : "safe",
            icon: Icon
          };
        });

        setThreats(recentScans);
      } catch (err) {
        setError(err.message || "Unable to load recent activity.");
      } finally {
        setLoading(false);
      }
    };

    fetchThreats();
  }, []);

  return (
    <section className="threat-section">
      <div className="threat-heading">
        <div>
          <h2>Recent Threat Activity</h2>
          <p>Latest security scans performed by the system.</p>
        </div>

        <span className="live-indicator">
          <span></span>
          LIVE MONITORING
        </span>
      </div>

      <div className="threat-list">
        {loading ? (
          <p>Loading recent activity...</p>
        ) : error ? (
          <p>{error}</p>
        ) : threats.length === 0 ? (
          <p>No recent activity found.</p>
        ) : (
          threats.map((threat, index) => {
            const Icon = threat.icon;

            return (
              <div className="threat-item" key={index}>
                <div className={`threat-icon ${threat.status}`}>
                  <Icon size={20} />
                </div>

                <div className="threat-info">
                  <h4>{threat.title}</h4>
                  <p>{threat.type}</p>
                </div>

                <div className="threat-time">
                  <Clock size={13} />
                  {threat.time}
                </div>

                <span className={`risk-badge ${threat.status}`}>
                  {threat.risk}
                </span>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

export default ThreatActivity;
