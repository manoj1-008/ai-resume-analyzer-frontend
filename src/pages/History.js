import React, { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [history, setHistory] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/resume/history`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setHistory(res.data);
      } catch (err) {
        console.log(err);
        alert("Failed to load history");
      }
    };

    fetchHistory();
  }, [token]);

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Resume Analysis History 📜</h1>

      {history.length === 0 && (
        <p style={{ color: "white" }}>No history found.</p>
      )}

      {history.map((item, index) => (
        <div key={index} style={styles.card}>
          <h2>ATS Score: {item.ats_score}%</h2>

          <p><strong>Strengths:</strong> {item.strengths.join(", ")}</p>
          <p><strong>Missing:</strong> {item.missing_keywords.join(", ")}</p>

          <p><strong>Suggestions:</strong></p>
          <ul>
            {item.suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    padding: "40px",
  },
  title: {
    color: "white",
    textAlign: "center",
    marginBottom: "30px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
  },
};

export default History;