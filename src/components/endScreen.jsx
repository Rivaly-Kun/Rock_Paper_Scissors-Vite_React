import React from "react";

export default function EndScreen({ result, onRestart }) {
  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h1>Game Over</h1>
      <p style={{ fontSize: "1.25rem", fontWeight: "600" }}>{result}</p>

      <button
        onClick={onRestart}
        style={{
          marginTop: "1.5rem",
          padding: "0.75rem 1.5rem",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#333",
          color: "white",
          cursor: "pointer",
          fontSize: "1rem",
          fontWeight: "bold",
        }}
      >
        Play Again
      </button>
    </div>
  );
}
