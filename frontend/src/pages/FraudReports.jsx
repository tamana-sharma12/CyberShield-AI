
import { useState } from "react";
import {
  FileText,
  Shield,
  Calendar,
  IndianRupee,
  Phone,
  Mail,
  Globe,
  FilePlus
} from "lucide-react";

function FraudReports() {
  const [formData, setFormData] = useState({
    fraudType: "",
    amount: "",
    date: "",
    description: "",
    contact: ""
  });

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Save fraud report to MongoDB
  const handleGenerate = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setReport(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/fraud-reports",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify({
            fraudType: formData.fraudType,
            amount: Number(formData.amount),
            date: formData.date,
            description: formData.description,
            contact: formData.contact
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to save fraud report."
        );
      }

      setReport({
        ...data.report,
        generatedAt: new Date().toLocaleString()
      });

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-content fraud-reports-page">

      <div className="welcome-section">
        <div>
          <h1>AI Fraud Report Generator</h1>
          <p>Create a structured report of an online fraud incident.</p>
        </div>

        <div className="welcome-icon">
          <FileText size={30} />
        </div>
      </div>

      <div className="fraud-report-card">

        <div className="fraud-report-heading">
          <div className="fraud-report-icon">
            <FilePlus size={23} />
          </div>

          <div>
            <h2>Fraud Incident Details</h2>
            <p>Enter the details of the incident below.</p>
          </div>
        </div>

        <form onSubmit={handleGenerate}>

          <div className="fraud-form-grid">

            <div className="fraud-form-group">
              <label>Fraud Type</label>

              <select
                name="fraudType"
                value={formData.fraudType}
                onChange={handleChange}
                required
              >
                <option value="">Select fraud type</option>
                <option value="Online Payment Fraud">Online Payment Fraud</option>
                <option value="Banking Fraud">Banking Fraud</option>
                <option value="Phishing">Phishing</option>
                <option value="Fake Shopping Website">Fake Shopping Website</option>
                <option value="Identity Theft">Identity Theft</option>
                <option value="Job Scam">Job Scam</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="fraud-form-group">
              <label>
                <IndianRupee size={15} />
                Financial Loss (₹)
              </label>

              <input
                type="number"
                name="amount"
                min="0"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                required
              />
            </div>

            <div className="fraud-form-group">
              <label>
                <Calendar size={15} />
                Incident Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                max={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div className="fraud-form-group">
              <label>
                <Phone size={15} />
                Suspected Contact
              </label>

              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Phone, email or website"
              />
            </div>

          </div>

          <div className="fraud-form-group fraud-description">
            <label>Incident Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain how the fraud happened..."
              rows="5"
              required
            />
          </div>

          {error && (
            <p className="fraud-report-error">
              {error}
            </p>
          )}

          <button
            className="generate-report-btn"
            type="submit"
            disabled={loading}
          >
            <FileText size={18} />
            {loading ? "Saving Report..." : "Generate Fraud Report"}
          </button>

        </form>
      </div>

      {report && (
        <div className="generated-fraud-report">

          <div className="generated-report-header">
            <div>
              <h2>
                <Shield size={21} />
                Fraud Incident Report
              </h2>

              <p>Report ID: {report.reportId}</p>
            </div>

            <span>SAVED REPORT</span>
          </div>

          <div className="generated-report-grid">

            <div>
              <span>Fraud Type</span>
              <strong>{report.fraudType}</strong>
            </div>

            <div>
              <span>Financial Loss</span>
              <strong>₹{report.amount}</strong>
            </div>

            <div>
              <span>Incident Date</span>
              <strong>
                {new Date(report.date).toLocaleDateString()}
              </strong>
            </div>

            <div>
              <span>Suspected Contact</span>
              <strong>{report.contact || "Not provided"}</strong>
            </div>

          </div>

          <div className="generated-report-description">
            <h3>Incident Description</h3>
            <p>{report.description}</p>
          </div>

          <p className="report-generated-time">
            Generated on: {report.generatedAt}
          </p>

        </div>
      )}

      <p className="fraud-report-note">
        <Shield size={14} />
        Fraud reports are securely saved to your account.
      </p>

    </div>
  );
}

export default FraudReports;
