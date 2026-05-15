import React, { useEffect, useState } from "react";
import axios from "axios";
import "./HistoryPage.css";

function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/quiz/history/${userId}`);
        setHistory(res.data);
      } catch (err) {
        console.error("Error fetching history:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [userId]);

  if (loading) return <div className="history-container">Loading...</div>;

  return (
    <div className="history-container">
      <h2>Your Quiz History</h2>
      {history.length === 0 ? (
        <p>No quiz history found.</p>
      ) : (
        <ul className="history-list">
          {history.map((entry, index) => (
            <li key={index} className="history-item">
              <p><strong>Score:</strong> {entry.totalScore}</p>
              <p><strong>Date:</strong> {new Date(entry.createdAt).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HistoryPage;
