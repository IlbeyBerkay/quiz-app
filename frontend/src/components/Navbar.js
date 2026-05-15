import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleQuit = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/quiz">Quiz</Link>
      <Link to="/history">History</Link>
      <Link to="/leaderboard">Leaderboard</Link>
      <button onClick={handleQuit} className="navbar-link logout-btn">Logout</button>
    </nav>
  );
}

export default Navbar;
