import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Live Sessions Platform</h1>
        <p>Start a session as admin or join as a student</p>
        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/admin")}
          >
            Start as Admin
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              const sessionId = prompt("Enter session ID:");
              if (sessionId) {
                navigate(`/session/${sessionId}`);
              }
            }}
          >
            Join as Student
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
