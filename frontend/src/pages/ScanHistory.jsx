
import { useEffect, useState } from "react";
import {
  History,
  Search,
  MessageSquare,
  Image,
  Globe,
  Mail,
  ShieldAlert,
  Filter,
  Loader2,
  Eye,
  X,
  CheckCircle,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";

function ScanHistory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedScan, setSelectedScan] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/scans",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load scan history.");
        }

        setHistoryData(data.scans || []);
      } catch (err) {
        console.error("Scan History Error:", err);
        setError(err.message || "Unable to load scan history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case "Screenshot Analyzer":
        return Image;
      case "Link Checker":
        return Globe;
      case "Email Detector":
        return Mail;
      default:
        return MessageSquare;
    }
  };

  const filteredHistory = historyData.filter((item) => {
    const message = item.message || "";
    const type = item.scanType || "Scam Message";
    const verdict = item.verdict || "";

    const matchesSearch =
      message.toLowerCase().includes(search.toLowerCase()) ||
      type.toLowerCase().includes(search.toLowerCase()) ||
      verdict.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.riskLevel === filter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const getRiskIcon = (risk) => {
    if (risk === "High") return AlertTriangle;
    if (risk === "Medium") return ShieldAlert;
    return ShieldCheck;
  };

  return (
    <div className="dashboard-content scan-history-page">
      <div className="welcome-section">
        <div>
          <h1>Security Scan History</h1>
          <p>View and manage your previous security scan records.</p>
        </div>

        <div className="welcome-icon">
          <History size={30} />
        </div>
      </div>

      <div className="history-stats">
        <div className="history-stat-card">
          <span>Total Scans</span>
          <h2>{historyData.length}</h2>
        </div>

        <div className="history-stat-card">
          <span>High Risk</span>
          <h2 className="high-text">
            {historyData.filter((item) => item.riskLevel === "High").length}
          </h2>
        </div>

        <div className="history-stat-card">
          <span>Medium Risk</span>
          <h2 className="medium-text">
            {historyData.filter((item) => item.riskLevel === "Medium").length}
          </h2>
        </div>

        <div className="history-stat-card">
          <span>Low Risk</span>
          <h2 className="low-text">
            {historyData.filter((item) => item.riskLevel === "Low").length}
          </h2>
        </div>
      </div>

      <div className="history-card">
        <div className="history-toolbar">
          <div className="history-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search scan history..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="history-filter">
            <Filter size={17} />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Risks</option>
              <option value="High">High Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="Low">Low Risk</option>
            </select>
          </div>
        </div>

        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>Scan Details</th>
                <th>Scan Type</th>
                <th>Risk Score</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                !error &&
                filteredHistory.map((item) => {
                  const Icon = getIcon(item.scanType);

                  return (
                    <tr key={item._id}>
                      <td>
                        <div className="history-name">
                          <div className="history-item-icon">
                            <Icon size={18} />
                          </div>
                          <strong>
                            {(item.message || "Scanned message").length > 35
                              ? item.message.slice(0, 35) + "..."
                              : item.message || "Scanned message"}
                          </strong>
                        </div>
                      </td>

                      <td>{item.scanType || "Scam Message"}</td>

                      <td>
                        <strong>{item.riskScore}/100</strong>
                      </td>

                      <td>{formatDate(item.createdAt)}</td>

                      <td>
                        <span
                          className={`history-risk ${(item.riskLevel || "low").toLowerCase()}`}
                        >
                          {item.riskLevel} Risk
                        </span>
                      </td>

                      <td>
                        <button
                          className="history-view-btn"
                          onClick={() => setSelectedScan(item)}
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>

          {loading && (
            <div className="history-empty">
              <Loader2 size={30} />
              <h3>Loading scan history...</h3>
            </div>
          )}

          {!loading && error && (
            <div className="history-empty">
              <ShieldAlert size={30} />
              <h3>Unable to load history</h3>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && filteredHistory.length === 0 && (
            <div className="history-empty">
              <ShieldAlert size={30} />
              <h3>No scan records found</h3>
              <p>
                {historyData.length === 0
                  ? "Your successful scans will appear here."
                  : "Try changing your search or risk filter."}
              </p>
            </div>
          )}
        </div>
      </div>

      <p className="history-demo-note">
        <History size={14} />
        Your scan history is stored securely in the database.
      </p>

      {/* Scan Details Modal */}
      {selectedScan && (
        <div
          className="scan-modal-overlay"
          onClick={() => setSelectedScan(null)}
        >
          <div
            className="scan-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="scan-modal-header">
              <div>
                <h2>Scan Details</h2>
                <p>Complete security analysis report</p>
              </div>

              <button
                className="scan-modal-close"
                onClick={() => setSelectedScan(null)}
                aria-label="Close"
              >
                <X size={22} />
              </button>
            </div>

            <div className="scan-modal-body">
              <div className="scan-detail-risk">
                {(() => {
                  const RiskIcon = getRiskIcon(selectedScan.riskLevel);
                  return <RiskIcon size={28} />;
                })()}

                <div>
                  <span>Risk Assessment</span>
                  <h3>{selectedScan.riskLevel} Risk</h3>
                </div>

                <strong>{selectedScan.riskScore}/100</strong>
              </div>

              <div className="scan-detail-section">
                <h3>Original Scanned Message</h3>
                <p className="scan-original-message">
                  {selectedScan.message}
                </p>
              </div>

              <div className="scan-detail-section">
                <h3>Scan Information</h3>
                <div className="scan-info-grid">
                  <div>
                    <span>Scan Type</span>
                    <strong>{selectedScan.scanType}</strong>
                  </div>

                  <div>
                    <span>AI Verdict</span>
                    <strong>{selectedScan.verdict}</strong>
                  </div>

                  <div>
                    <span>Date & Time</span>
                    <strong>{formatDate(selectedScan.createdAt)}</strong>
                  </div>
                </div>
              </div>

              <div className="scan-detail-section">
                <h3>AI Explanation</h3>
                <p>{selectedScan.explanation || "No explanation available."}</p>
              </div>

              <div className="scan-detail-section">
                <h3>Suspicious Indicators</h3>

                {selectedScan.indicators?.length > 0 ? (
                  <ul className="scan-detail-list">
                    {selectedScan.indicators.map((indicator, index) => (
                      <li key={index}>
                        <AlertTriangle size={16} />
                        {indicator}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No suspicious indicators found.</p>
                )}
              </div>

              <div className="scan-detail-section">
                <h3>Safety Recommendations</h3>

                {selectedScan.recommendations?.length > 0 ? (
                  <ul className="scan-detail-list recommendation-list">
                    {selectedScan.recommendations.map((recommendation, index) => (
                      <li key={index}>
                        <CheckCircle size={16} />
                        {recommendation}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No recommendations available.</p>
                )}
              </div>
            </div>

            <div className="scan-modal-footer">
              <button onClick={() => setSelectedScan(null)}>
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ScanHistory;
