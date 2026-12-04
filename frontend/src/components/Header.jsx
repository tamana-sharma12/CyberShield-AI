
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  ShieldCheck,
  X,
  AlertTriangle,
  Info,
  CheckCircle,
  Check,
  User,
  Settings,
  LogOut,
  ChevronDown
} from "lucide-react";

function Header() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Suspicious Message Detected",
      message: "A message contains suspicious links and urgent language.",
      time: "2 minutes ago",
      type: "high",
      read: false
    },
    {
      id: 2,
      title: "Website Risk Alert",
      message: "A website has been flagged for further security checking.",
      time: "15 minutes ago",
      type: "medium",
      read: false
    },
    {
      id: 3,
      title: "Security Scan Completed",
      message: "Your latest security scan has been completed.",
      time: "1 hour ago",
      type: "success",
      read: true
    }
  ]);

  const tools = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Scam Detector", path: "/scam-detector" },
    { name: "Screenshot Analyzer", path: "/screenshot-analyzer" },
    { name: "Link Checker", path: "/link-checker" },
    { name: "Email Fraud Detector", path: "/email-detector" },
    { name: "Risk Analyzer", path: "/risk-analyzer" },
    { name: "AI Security Assistant", path: "/security-assistant" },
    { name: "Fraud Reports", path: "/fraud-reports" },
    { name: "Scan History", path: "/scan-history" },
    { name: "Settings", path: "/settings" }
  ];

  const filteredTools = tools.filter((tool) =>
    tool.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const handleSelect = (path) => {
    navigate(path);
    setSearch("");
    setShowResults(false);
    setShowProfileMenu(false);
    setShowNotifications(false);
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && filteredTools.length > 0) {
      handleSelect(filteredTools[0].path);
    }

    if (e.key === "Escape") {
      setShowResults(false);
    }
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true }))
    );
  };

  const getNotificationIcon = (type) => {
    if (type === "high") {
      return <AlertTriangle size={19} />;
    }

    if (type === "medium") {
      return <Info size={19} />;
    }

    return <CheckCircle size={19} />;
  };

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setShowProfileMenu(false);
  navigate("/login", { replace: true });
};

  return (
    <header className="dashboard-header">
      <div className="header-title">
        <h2>Security Dashboard</h2>
        <p>Monitor your digital security with AI</p>
      </div>

      <div className="header-actions">

        {/* Search */}
        <div className="header-search-wrapper">
          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search security tools..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowResults(true);
                setShowNotifications(false);
                setShowProfileMenu(false);
              }}
              onFocus={() => setShowResults(true)}
              onKeyDown={handleSearch}
            />

            {search && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => {
                  setSearch("");
                  setShowResults(false);
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {showResults && search.trim() && (
            <div className="search-results">
              {filteredTools.length > 0 ? (
                filteredTools.map((tool) => (
                  <button
                    type="button"
                    key={tool.path}
                    className="search-result-item"
                    onClick={() => handleSelect(tool.path)}
                  >
                    <Search size={15} />
                    <span>{tool.name}</span>
                  </button>
                ))
              ) : (
                <p className="search-no-result">
                  No security tool found.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="notification-wrapper">
          <button
            type="button"
            className="notification-btn"
            aria-label="Notifications"
            onClick={() => {
              setShowNotifications((prev) => !prev);
              setShowResults(false);
              setShowProfileMenu(false);
            }}
          >
            <Bell size={19} />

            {unreadCount > 0 && (
              <span className="notification-dot">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <div className="notification-header">
                <div>
                  <h3>Notifications</h3>
                  <span>{unreadCount} unread alerts</span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="notification-actions">
                <button
                  type="button"
                  onClick={markAllAsRead}
                  disabled={unreadCount === 0}
                >
                  <Check size={14} />
                  Mark all as read
                </button>
              </div>

              <div className="notification-list">
                {notifications.length > 0 ? (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`notification-item ${item.read ? "read" : "unread"} ${item.type}`}
                    >
                      <div className="notification-icon">
                        {getNotificationIcon(item.type)}
                      </div>

                      <div className="notification-content">
                        <h4>{item.title}</h4>
                        <p>{item.message}</p>
                        <span>{item.time}</span>

                        {!item.read && (
                          <button
                            type="button"
                            className="mark-read-btn"
                            onClick={() => markAsRead(item.id)}
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="empty-notifications">
                    No notifications available.
                  </p>
                )}
              </div>

              <div className="notification-footer">
                Security notification center
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="profile-dropdown-wrapper">
          <button
            type="button"
            className="profile profile-dropdown-btn"
            onClick={() => {
              setShowProfileMenu((prev) => !prev);
              setShowNotifications(false);
              setShowResults(false);
            }}
          >
            <div className="profile-icon">
              <ShieldCheck size={21} />
            </div>

            <div className="profile-info">
              <h4>Security Admin</h4>
              <span>Administrator</span>
            </div>

            <ChevronDown
              size={16}
              className={`profile-chevron ${showProfileMenu ? "rotate" : ""}`}
            />
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown-menu">

              <div className="profile-menu-heading">
                <div className="profile-menu-avatar">
                  <ShieldCheck size={22} />
                </div>

                <div>
                  <h4>Security Admin</h4>
                  <span>Administrator</span>
                </div>
              </div>

              <div className="profile-menu-divider"></div>

              {/* My Profile */}
              <button
                type="button"
                className="profile-menu-item"
                onClick={() => handleSelect("/profile")}
              >
                <User size={17} />
                <span>My Profile</span>
              </button>

              {/* Account Settings */}
              <button
                type="button"
                className="profile-menu-item"
                onClick={() => handleSelect("/settings")}
              >
                <Settings size={17} />
                <span>Account Settings</span>
              </button>

              <div className="profile-menu-divider"></div>

              {/* Logout */}
              <button
                type="button"
                className="profile-menu-item logout-item"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                <span>Logout</span>
              </button>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Header;
