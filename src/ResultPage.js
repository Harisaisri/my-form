import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Submitted Details</h2>

      <div style={{ marginTop: 20 }}>
        {Object.entries(state).map(([key, value]) => (
          key !== "showPassword" && (
            <p key={key}>
              <strong>{key}:</strong> {value}
            </p>
          )
        ))}
      </div>

      <button
        onClick={() => navigate("/")}
        style={{ padding: 10, marginTop: 20 }}
      >
        Back
      </button>
    </div>
  );
}

export default ResultPage;
