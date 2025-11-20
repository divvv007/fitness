import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import Goals from "./components/Goals";
import History from "./components/History";
import Reports from "./components/Reports";
import StreakTracker from "./components/StreakTracker";
import Tips from "./components/Tips";

function App() {
  return (
    <Router>
      <Routes>
        {/* 🔹 Auth Routes */}
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />

        {/* 🔹 Main Dashboard */}
         <Route path="/" element={<Dashboard />} />
  <Route path="/dashboard" element={<Dashboard />} />
        {/* 🔹 Fitness Features */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/history" element={<History />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/streakTracker" element={<StreakTracker/>} />
        <Route path="/tips" element={<Tips />} />

        {/* ✅ Optional: Catch-all Route */}
        <Route
          path="*"
          element={
            <div
              style={{
                textAlign: "center",
                padding: "50px",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              
              <a href="/dashboard" style={{ color: "#007bff" }}>
                Go back to Dashboard
              </a>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
