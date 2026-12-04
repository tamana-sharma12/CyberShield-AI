
import { NavLink } from "react-router-dom";
import {
  Shield,
  LayoutDashboard,
  ScanSearch,
  Image,
  Link,
  Mail,
  Activity,
  MessageCircle,
  FileText,
  History,
  Settings,
  ClipboardList
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Shield size={25} />
        </div>

        <div>
          <h2>CyberShield</h2>
          <span>AI SECURITY SYSTEM</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        <NavLink to="/dashboard" end className="menu-item">
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/scam-detector" className="menu-item">
          <ScanSearch size={19} />
          <span>Scam Detector</span>
        </NavLink>

        <NavLink to="/screenshot-analyzer" className="menu-item">
          <Image size={19} />
          <span>Screenshot Analyzer</span>
        </NavLink>

        <NavLink to="/link-checker" className="menu-item">
          <Link size={19} />
          <span>Link Checker</span>
        </NavLink>

        <NavLink to="/email-detector" className="menu-item">
          <Mail size={19} />
          <span>Email Fraud Detector</span>
        </NavLink>

        <NavLink to="/risk-analyzer" className="menu-item">
          <Activity size={19} />
          <span>Risk Analyzer</span>
        </NavLink>

        <NavLink to="/security-assistant" className="menu-item">
          <MessageCircle size={19} />
          <span>AI Security Assistant</span>
        </NavLink>

        <NavLink to="/fraud-reports" className="menu-item">
          <FileText size={19} />
          <span>Fraud Reports</span>
        </NavLink>

        <NavLink to="/fraud-report-history" className="menu-item">
          <ClipboardList size={19} />
          <span>Fraud Report History</span>
        </NavLink>

        <NavLink to="/scan-history" className="menu-item">
          <History size={19} />
          <span>Scan History</span>
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="menu-item">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <div className="security-status">
          <span className="status-dot"></span>
          <span>Security System Active</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
