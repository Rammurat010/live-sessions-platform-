import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import VideoPlayer from "./VideoPlayer";
import { getSession } from "../services/api";
import "./StudentPage.css";

const StudentPage = () => {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await getSession(sessionId);
        if (response.success) {
          setSession(response.session);
        } else {
          setError("Session not found");
        }
      } catch (err) {
        setError("Error joining session: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="student-container">
        <div className="loading">Joining session...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="student-container">
      <header className="student-header">
        <h1>Live Session</h1>
        <p>Session ID: {sessionId}</p>
      </header>

      <div className="student-content">
        <div className="video-section">
          <h3>Video Player (Student)</h3>
          <VideoPlayer userType="student" sessionId={sessionId} />
        </div>

        <div className="session-info">
          <p>You are participating in a live session as a student.</p>
          <p>
            Use the video controls to play, pause, adjust volume, or enter
            fullscreen mode.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentPage;
