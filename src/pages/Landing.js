import React from "react";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>AI Resume Analyzer 🚀</h1>
        <p style={styles.subtitle}>
          Boost your resume score and land your dream job faster.
        </p>

        <div style={styles.buttons}>
          <button style={styles.primary} onClick={() => navigate("/login")}>
            Get Started
          </button>
          <button style={styles.secondary} onClick={() => navigate("/register")}>
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    textAlign: "center",
  },
  content: { maxWidth: "600px" },
  title: { fontSize: "48px", marginBottom: "20px" },
  subtitle: { fontSize: "18px", marginBottom: "30px" },
  buttons: { display: "flex", gap: "20px", justifyContent: "center" },
  primary: {
    padding: "12px 25px",
    borderRadius: "8px",
    border: "none",
    background: "white",
    color: "#667eea",
    fontWeight: "bold",
    cursor: "pointer",
  },
  secondary: {
    padding: "12px 25px",
    borderRadius: "8px",
    border: "2px solid white",
    background: "transparent",
    color: "white",
    cursor: "pointer",
  },
};

export default Landing;