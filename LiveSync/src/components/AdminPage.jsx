import React, { useState } from "react";
import VideoPlayer from "./VideoPlayer";
import { createSession } from "../services/api";
import "./AdminPage.css";

const AdminPage = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleStartSession = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await createSession();
      if (response.success) {
        setSession(response.session);
      } else {
        setError("Failed to create session");
      }
    } catch (err) {
      setError("Error creating session: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(session.userurl);
    alert("Session URL copied to clipboard!");
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
      </header>

      <div className="admin-content">
        {!session ? (
          <div className="session-setup">
            <button
              className="start-session-btn"
              onClick={handleStartSession}
              disabled={loading}
            >
              {loading ? "Creating Session..." : "START SESSION"}
            </button>
            {error && <div className="error-message">{error}</div>}
          </div>
        ) : (
          <div className="session-active">
            <div className="session-info">
              <h3>Session Created Successfully!</h3>
              <p>
                <strong>Session ID:</strong> {session.unique_id}
              </p>
              <div className="url-section">
                <p>
                  <strong>Student URL:</strong>
                </p>
                <div className="url-container">
                  <code>{session.userurl}</code>
                  <button className="copy-btn" onClick={copyToClipboard}>
                    Copy
                  </button>
                </div>
              </div>
              <p className="info-text">
                Share this URL with students to let them join the session.
              </p>
            </div>

            <div className="video-section">
              <h3>Video Player (Admin)</h3>
              <VideoPlayer userType="admin" sessionId={session.unique_id} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
