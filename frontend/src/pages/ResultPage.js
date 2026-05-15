import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./ResultPage.css";

function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const score = location.state?.score || 0;
  const total = location.state?.total || 1000;
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="result-container">
      <h2>Quiz Completed!</h2>
      <div className="score-box">
        <p>Your Score</p>
        <h1>{score}</h1>
        <p>{percentage}% Success</p>
      </div>
      <button className="btn" onClick={() => navigate("/history")}>
        View History
      </button>
      <button className="btn" onClick={() => navigate("/quiz")}>
        Try Again
      </button>
    </div>
  );
}

export default ResultPage;
