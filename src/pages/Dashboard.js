import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const analyzeResume = async () => {
    if (!file) {
      alert("Please upload a PDF file first.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/resume/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Backend returns { message, data }
      setResult(res.data.data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("Analysis failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>AI Resume Analyzer 🚀</h1>
        <p style={styles.subtitle}>
          Upload your resume and get instant ATS insights
        </p>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          style={styles.fileInput}
        />

        <button style={styles.primaryBtn} onClick={analyzeResume}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {result && (
          <div style={styles.resultCard}>
            <h2>ATS Score: {result.ats_score}%</h2>

            <div style={styles.section}>
              <h4>Strengths:</h4>
              <p>{result.strengths.join(", ") || "None detected"}</p>
            </div>

            <div style={styles.section}>
              <h4>Missing Keywords:</h4>
              <p>{result.missing_keywords.join(", ") || "None"}</p>
            </div>

            <div style={styles.section}>
              <h4>Suggestions:</h4>
              <ul>
                {result.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div style={styles.actions}>
          <button
            style={styles.secondaryBtn}
            onClick={() => navigate("/history")}
          >
            View History
          </button>

          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    padding: "40px",
    borderRadius: "20px",
    width: "550px",
    color: "white",
    textAlign: "center",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
  },
  title: {
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "14px",
    marginBottom: "20px",
    opacity: 0.9,
  },
  fileInput: {
    marginBottom: "20px",
  },
  primaryBtn: {
    width: "100%",
    padding: "12px",
    background: "#00c6ff",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  resultCard: {
    marginTop: "25px",
    background: "rgba(255,255,255,0.2)",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "left",
  },
  section: {
    marginTop: "10px",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "25px",
  },
  secondaryBtn: {
    padding: "10px 20px",
    background: "#6a11cb",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
  logoutBtn: {
    padding: "10px 20px",
    background: "#ff4b2b",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
};

export default Dashboard;