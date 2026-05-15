import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="container">
      <div className="box">
        <h1>Welcome to the Quiz App</h1>
        <p>Test your knowledge with fun quizzes!</p>
        <div className="button-group">
          <Link to="/login">
            <button className="primary-button">Login</button>
          </Link>
          <Link to="/register">
            <button className="secondary-button">Register</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
