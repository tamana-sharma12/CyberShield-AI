
import {
  MessageSquare,
  Link,
  Mail,
  Image,
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function QuickScan() {
  const navigate = useNavigate();

  const scanOptions = [
    {
      title: "Scan Message",
      description: "Detect suspicious SMS and WhatsApp messages.",
      icon: MessageSquare,
      color: "purple",
      label: "Message Scanner",
      path: "/scam-detector"
    },
    {
      title: "Check URL",
      description: "Analyze suspicious website links.",
      icon: Link,
      color: "green",
      label: "URL Scanner",
      path: "/link-checker"
    },
    {
      title: "Scan Email",
      description: "Identify phishing and fraudulent emails.",
      icon: Mail,
      color: "orange",
      label: "Email Scanner",
      path: "/email-detector"
    },
    {
      title: "Analyze Screenshot",
      description: "Inspect screenshots for scam indicators.",
      icon: Image,
      color: "red",
      label: "Image Scanner",
      path: "/screenshot-analyzer"
    }
  ];

  return (
    <section className="quick-scan-section">
      <div className="quick-scan-heading">
        <div>
          <h2>Quick Security Scan</h2>
          <p>Choose a tool to start analyzing potential threats.</p>
        </div>

        <div className="scan-label">
          <ShieldCheck size={16} />
          AI Powered Tools
        </div>
      </div>

      <div className="quick-scan-grid">
        {scanOptions.map((option, index) => {
          const Icon = option.icon;

          return (
            <div className="quick-scan-card" key={index}>
              <div className={`quick-scan-icon ${option.color}`}>
                <Icon size={23} />
              </div>

              <span className="scan-category">{option.label}</span>

              <h3>{option.title}</h3>

              <p>{option.description}</p>

              <button
                className="scan-action"
                onClick={() => navigate(option.path)}
              >
                Start Scan
                <ArrowUpRight size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default QuickScan;
