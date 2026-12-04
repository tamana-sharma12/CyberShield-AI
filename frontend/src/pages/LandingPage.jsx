import {
  Shield,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  ScanSearch,
  Globe,
  Mail,
  Image,
  Lock,
  MessageCircle,
  CheckCircle,
  Zap
} from "lucide-react";

import { useState } from "react";

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: ScanSearch,
      title: "Scam Message Detector",
      description: "Identify suspicious messages and possible online scams."
    },
    {
      icon: Image,
      title: "Screenshot Analyzer",
      description: "Analyze screenshots for potential fraud indicators."
    },
    {
      icon: Globe,
      title: "AI Link Checker",
      description: "Check suspicious URLs for possible security risks."
    },
    {
      icon: Mail,
      title: "Email Fraud Detector",
      description: "Detect common phishing and email fraud warning signs."
    },
    {
      icon: ShieldCheck,
      title: "AI Risk Analyzer",
      description: "Understand security risks and receive safety recommendations."
    },
    {
      icon: MessageCircle,
      title: "AI Security Assistant",
      description: "Get guidance about cybersecurity and online safety."
    }
  ];

  return (
    <div className="landing-page">

        <div className="landing-background-effects">
  <div className="landing-orb orb-one"></div>
  <div className="landing-orb orb-two"></div>
  <div className="landing-orb orb-three"></div>
  <div className="landing-grid-overlay"></div>
</div>

      {/* NAVBAR */}
      <nav className="landing-navbar">
        <a href="/" className="landing-logo">
          <div className="landing-logo-icon">
            <Shield size={25} />
          </div>
          <span>CyberShield <strong>AI</strong></span>
        </a>

        <div className={`landing-nav-links ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
        </div>

        <div className="landing-nav-actions">
          <a href="/login" className="landing-login-btn">Login</a>
          <a href="/register" className="landing-signup-btn">
            Get Started <ArrowRight size={16} />
          </a>
        </div>

        <button
          className="landing-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="landing-hero" id="home">
        <div className="landing-hero-content">
          <div className="landing-badge">
            <Zap size={15} />
            AI-POWERED CYBERSECURITY PLATFORM
          </div>

          <h1>
            Protect Your Digital World With
            <span> CyberShield AI</span>
          </h1>

          <p>
            Stay alert, detect suspicious activities, and understand
            potential online threats with intelligent cybersecurity tools.
          </p>

          <div className="landing-hero-actions">
            <a href="/register" className="landing-primary-btn">
              Get Started <ArrowRight size={18} />
            </a>

            <a href="#features" className="landing-secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="landing-trust-text">
            <ShieldCheck size={17} />
            Smarter Awareness. Safer Digital Experiences.
          </div>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-shield-glow">
            <div className="landing-shield-circle">
              <ShieldCheck size={100} />
            </div>
          </div>

          <div className="landing-floating-card card-one">
            <CheckCircle size={19} />
            <div>
              <strong>Security Monitoring</strong>
              <span>Threat awareness</span>
            </div>
          </div>

          <div className="landing-floating-card card-two">
            <Shield size={19} />
            <div>
              <strong>Cyber Protection</strong>
              <span>Digital safety tools</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="landing-features" id="features">
        <div className="landing-section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything You Need for Digital Safety</h2>
          <p>
            Explore intelligent tools designed to help identify
            common online fraud and cybersecurity risks.
          </p>
        </div>

        <div className="landing-features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="landing-feature-card" key={index}>
                <div className="landing-feature-icon">
                  <Icon size={25} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span className="landing-feature-arrow">
                  <ArrowRight size={17} />
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="landing-about" id="about">
        <div className="landing-about-visual">
          <div className="landing-about-icon">
            <Lock size={65} />
            <span>CYBER SECURITY</span>
          </div>
        </div>

        <div className="landing-about-content">
          <span>ABOUT CYBERSHIELD AI</span>
          <h2>Making Online Safety Smarter and Simpler</h2>

          <p>
            CyberShield AI is designed to help users understand
            potential digital threats through a collection of
            cybersecurity analysis tools.
          </p>

          <div className="landing-about-points">
            <div><CheckCircle size={18} /> Suspicious message awareness</div>
            <div><CheckCircle size={18} /> Website and email risk indicators</div>
            <div><CheckCircle size={18} /> Security guidance and reports</div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="landing-how" id="how-it-works">
        <div className="landing-section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three Simple Steps to Get Started</h2>
          <p>Understand potential security risks with a simple workflow.</p>
        </div>

        <div className="landing-steps-grid">
          <div className="landing-step-card">
            <div>01</div>
            <h3>Choose a Security Tool</h3>
            <p>Select a message, screenshot, email or website analysis tool.</p>
          </div>

          <div className="landing-step-card">
            <div>02</div>
            <h3>Submit Your Content</h3>
            <p>Enter a message, upload an image or provide a website link.</p>
          </div>

          <div className="landing-step-card">
            <div>03</div>
            <h3>Review the Result</h3>
            <p>Understand risk indicators and follow recommended safety steps.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="landing-cta">
        <ShieldCheck size={45} />
        <h2>Take a Smarter Step Towards Digital Safety</h2>
        <p>Explore CyberShield AI security tools and improve your online awareness.</p>
        <a href="/register" className="landing-primary-btn">
          Get Started Now <ArrowRight size={18} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <a href="/" className="landing-logo">
          <div className="landing-logo-icon">
            <Shield size={22} />
          </div>
          <span>CyberShield <strong>AI</strong></span>
        </a>

        <p>AI-powered digital security and fraud awareness platform.</p>

        <span>© 2026 CyberShield AI. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default LandingPage;