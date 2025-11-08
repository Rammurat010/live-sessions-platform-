import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminPage from "./components/AdminPage";
import StudentPage from "./components/StudentPage";
import HomePage from "./components/HomePage";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/session/:sessionId" element={<StudentPage />} />
      </Routes>
    </div>
  );
}

export default App;
