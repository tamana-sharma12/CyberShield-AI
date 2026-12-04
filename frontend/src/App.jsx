
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import ScamDetector from "./pages/ScamDetector";
import ScreenshotAnalyzer from "./pages/ScreenshotAnalyzer";
import LinkChecker from "./pages/LinkChecker";
import EmailDetector from "./pages/EmailDetector";
import RiskAnalyzer from "./pages/RiskAnalyzer";
import SecurityAssistant from "./pages/SecurityAssistant";
import FraudReports from "./pages/FraudReports";
import FraudReportHistory from "./pages/FraudReportHistory";
import ScanHistory from "./pages/ScanHistory";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import "./App.css";

function AppContent() {
  const location = useLocation();

  const isPublicPage = [
    "/",
    "/login",
    "/register",
    "/forgot-password"
  ].includes(location.pathname);

  if (isPublicPage) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* Password reset page is public */}
      <Route
        path="/reset-password/:token"
        element={<ResetPassword />}
      />

      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={
            <div className="app-container">
              <Sidebar />
              <main className="main-content">
                <Header />
                <Dashboard />
              </main>
            </div>
          }
        />

        <Route path="/scam-detector" element={<ProtectedLayout><ScamDetector /></ProtectedLayout>} />
        <Route path="/screenshot-analyzer" element={<ProtectedLayout><ScreenshotAnalyzer /></ProtectedLayout>} />
        <Route path="/link-checker" element={<ProtectedLayout><LinkChecker /></ProtectedLayout>} />
        <Route path="/email-detector" element={<ProtectedLayout><EmailDetector /></ProtectedLayout>} />
        <Route path="/risk-analyzer" element={<ProtectedLayout><RiskAnalyzer /></ProtectedLayout>} />
        <Route path="/security-assistant" element={<ProtectedLayout><SecurityAssistant /></ProtectedLayout>} />
        <Route path="/fraud-reports" element={<ProtectedLayout><FraudReports /></ProtectedLayout>} />
        <Route path="/fraud-report-history" element={<ProtectedLayout><FraudReportHistory /></ProtectedLayout>} />
        <Route path="/scan-history" element={<ProtectedLayout><ScanHistory /></ProtectedLayout>} />
        <Route path="/settings" element={<ProtectedLayout><Settings /></ProtectedLayout>} />
        <Route path="/profile" element={<ProtectedLayout><Profile /></ProtectedLayout>} />
      </Route>
    </Routes>
  );
}

function ProtectedLayout({ children }) {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
  