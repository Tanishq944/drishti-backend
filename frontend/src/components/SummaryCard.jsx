import React, { useState } from "react";

function SummaryCard() {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");

  const fetchSummary = async () => {
    setLoading(true);
    setSummary("");

    try {
      const res = await fetch("http://localhost:8000/generate_summary?zone=West");
      const data = await res.json();
      setSummary(data.summary);
    } catch (err) {
      console.error("Error fetching summary:", err);
      setSummary("Error fetching summary.");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
        marginTop: "20px",
      }}
    >
      <button
        onClick={fetchSummary}
        style={{
          padding: "10px 20px",
          backgroundColor: "#1976d2",
          color: "white",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        {loading ? "Loading..." : "Generate Summary"}
      </button>

      {summary && (
        <div style={{ marginTop: "20px", whiteSpace: "pre-line" }}>
          <strong>Summary:</strong>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default SummaryCard;
