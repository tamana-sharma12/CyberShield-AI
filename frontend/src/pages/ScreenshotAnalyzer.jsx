
import { useState } from "react";
import {
  ImagePlus,
  UploadCloud,
  ShieldAlert,
  ScanSearch,
  X,
  FileImage,
  Info,
  ShieldCheck,
  AlertTriangle,
  Loader2
} from "lucide-react";

function ScreenshotAnalyzer() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(selectedFile.type)) {
      setError("Please upload a PNG, JPG, JPEG, or WEBP image.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");

    e.target.value = "";
  };

  const handleRemove = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview("");
    setResult(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError("Please upload a screenshot first.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again to analyze a screenshot.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const base64Image = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(
          new Error("Unable to read the uploaded image.")
        );

        reader.readAsDataURL(image);
      });

      const response = await fetch(
        "http://localhost:5000/api/screenshot/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            image: base64Image
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to analyze this screenshot."
        );
      }

      setResult(data.result);

    } catch (err) {
      setError(
        err.message || "Unable to analyze this screenshot right now."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRiskClass = (riskLevel) => {
    if (riskLevel === "High") return "danger";
    if (riskLevel === "Medium") return "warning";
    return "safe";
  };

  return (
    <div className="dashboard-content screenshot-page">

      {/* PAGE HEADER */}
      <div className="welcome-section">
        <div>
          <h1>Screenshot Analyzer</h1>
          <p>
            Upload suspicious screenshots to identify potential digital threats.
          </p>
        </div>

        <div className="welcome-icon">
          <ImagePlus size={30} />
        </div>
      </div>

      {/* UPLOAD CARD */}
      <div className="screenshot-card">

        <div className="screenshot-heading">
          <div className="scanner-icon">
            <ImagePlus size={24} />
          </div>

          <div>
            <h2>AI Screenshot Scanner</h2>
            <p>
              Upload an SMS, WhatsApp chat, or suspicious email screenshot.
            </p>
          </div>
        </div>

        <label className="upload-area" htmlFor="screenshot-upload">

          {!preview ? (
            <>
              <UploadCloud size={45} />

              <h3>Upload Your Screenshot</h3>

              <p>
                Click to browse or select an image from your device
              </p>

              <span>PNG, JPG, JPEG, WEBP (Max 5 MB)</span>
            </>
          ) : (
            <div className="image-preview">
              <img
                src={preview}
                alt="Uploaded screenshot preview"
              />
            </div>
          )}

          <input
            id="screenshot-upload"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImageChange}
            disabled={loading}
            hidden
          />

        </label>

        {/* SELECTED FILE */}
        {image && (
          <div className="selected-file">
            <div>
              <FileImage size={20} />
              <span>{image.name}</span>
            </div>

            <button
              onClick={handleRemove}
              title="Remove image"
              type="button"
              disabled={loading}
            >
              <X size={19} />
            </button>
          </div>
        )}

        {error && (
          <p className="email-error">{error}</p>
        )}

        {/* ACTION BUTTONS */}
        <div className="screenshot-actions">

          <button
            className="clear-btn"
            onClick={handleRemove}
            disabled={!image || loading}
            type="button"
          >
            <X size={17} />
            Remove Image
          </button>

          <button
            className="scan-btn"
            disabled={!image || loading}
            onClick={handleAnalyze}
            type="button"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="spin" />
                Analyzing...
              </>
            ) : (
              <>
                <ScanSearch size={18} />
                Analyze Screenshot
              </>
            )}
          </button>

        </div>

        <p className="scanner-note">
          <ShieldAlert size={15} />
          AI will check uploaded screenshots for suspicious content.
        </p>

      </div>

      {/* ANALYSIS RESULT */}
      {result && (
        <div className="analysis-result">

          <div className="result-heading">
            <div>
              <h2>Screenshot Analysis Result</h2>
              <p>
                AI-powered screenshot security assessment.
              </p>
            </div>

            <span className="demo-badge">AI ANALYSIS</span>
          </div>

          <div className="result-overview">

            <div className={`risk-score-card ${handleRiskClass(result.riskLevel)}`}>
              {result.riskLevel === "High" ? (
                <AlertTriangle size={25} />
              ) : (
                <ShieldCheck size={25} />
              )}

              <h3>{result.riskScore}/100</h3>

              <span>AI Risk Score</span>

              <strong>{result.riskLevel} Risk</strong>
            </div>

            <div className="risk-details">
              <h3>Security Assessment</h3>

              <p>{result.explanation}</p>

              <div className="risk-progress">
                <div
                  className="risk-progress-fill"
                  style={{
                    width: `${result.riskScore}%`
                  }}
                ></div>
              </div>

              <span>Verdict: {result.verdict}</span>
            </div>

          </div>

          <div className="result-sections">

            <div className="result-info-card">
              <h3>
                <AlertTriangle size={19} />
                Suspicious Indicators
              </h3>

              {result.indicators?.length > 0 ? (
                <ul>
                  {result.indicators.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>No specific risk indicators reported.</p>
              )}
            </div>

            <div className="result-info-card">
              <h3>
                <Info size={19} />
                AI Explanation
              </h3>

              <p>{result.explanation}</p>
            </div>

            <div className="result-info-card">
              <h3>
                <ShieldCheck size={19} />
                Safety Recommendations
              </h3>

              {result.recommendations?.length > 0 ? (
                <ul>
                  {result.recommendations.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>No recommendations available.</p>
              )}
            </div>

          </div>

          <div className="result-disclaimer">
            <ShieldCheck size={17} />
            This is an AI-based screenshot assessment. It does not independently verify links, senders, or transactions.
          </div>

        </div>
      )}

    </div>
  );
}

export default ScreenshotAnalyzer;
