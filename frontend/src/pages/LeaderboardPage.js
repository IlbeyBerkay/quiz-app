import React, { useEffect, useState } from "react";
import axios from "axios";
import "./LeaderboardPage.css";

function LeaderboardPage() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/quiz/leaderboard/top-scores");
        setLeaders(res.data);
      } catch (err) {
        console.error("Failed to load leaderboard:", err);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <div className="leaderboard-container">
      <h2>Top Scorers</h2>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Username</th>
            <th>Highest Score</th>

          </tr>
        </thead>
        <tbody>
          {leaders.map((user, idx) => (
            <tr key={user.username}>
              <td>{idx + 1}</td>
              <td>{user.username}</td>
              <td>{Math.round(user.maxScore)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeaderboardPage;
