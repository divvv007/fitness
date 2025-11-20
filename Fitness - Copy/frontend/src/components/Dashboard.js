// src/components/Dashboard.js
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import Navbar from "./Navbar";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Bar,
  ResponsiveContainer,
} from "recharts";

/* Neon Theme */
const PINK = "#FF4FF8";
const PURPLE = "#9B5CF6";

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [formType, setFormType] = useState("workout");
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  /* ---------------- FETCH SUMMARY ---------------- */
  const fetchSummary = useCallback(async () => {
    try {
      const res = await api.get("summary/");
      setSummary(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.clear();
        navigate("/login");
      }
    }
  }, [navigate]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  /* ---------------- SUBMIT FORM ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const ENDPOINTS = {
      workout: "workouts/",
      water: "water/",
      sleep: "sleep/",
      goal: "goals/",
    };

    const clean = { ...formData };
    if (formType === "water") clean.glasses = Number(clean.glasses);
    if (formType === "sleep") clean.hours = Number(clean.hours);

    try {
      await api.post(ENDPOINTS[formType], clean);
      setMessage("✔ Saved!");
      fetchSummary();
      setTimeout(() => setMessage(""), 2000);
    } catch {
      setMessage("❌ Error!");
    }
  };

  if (!summary) return <h3 style={{ color: PINK }}>Loading...</h3>;

  const pieData = [
    { name: "Workouts", value: summary.total_workouts },
    { name: "Calories", value: summary.total_calories },
  ];

  const barData = [
    { name: "Today", Water: summary.water_today, Sleep: summary.sleep_hours },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#000",
        color: "#fff",
        fontFamily: "Poppins",
      }}
    >
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          padding: "30px",
          marginLeft: sidebarOpen ? "220px" : "75px",
          marginRight: "30px", // Prevent right-side overlap
          transition: ".3s",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            fontWeight: 900,
            marginBottom: "25px",
            color: PINK,
            textShadow: `0 0 20px ${PINK}`,
          }}
        >
          🔥 Dashboard Overview
        </h2>

        {/* ========== TOP SUMMARY ROW ========== */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "20px",
            marginBottom: "25px",
          }}
        >
          {[
            `💪 Workouts: ${summary.total_workouts}`,
            `🔥 Calories: ${summary.total_calories}`,
            `💧 Water: ${summary.water_today} glasses`,
            `😴 Sleep: ${summary.sleep_hours} hrs`,
          ].map((txt, i) => (
            <div
              key={i}
              className="dashboard-card"
              style={{
                padding: "20px",
                background: "rgba(20,15,25,0.55)",
                borderRadius: "18px",
                border: `2px solid ${PURPLE}`,
                boxShadow: `0 0 20px ${PINK}33`,
                fontWeight: 700,
                textAlign: "center",
                transition: "0.25s",
              }}
            >
              {txt}
            </div>
          ))}
        </div>

        {/* ========== GRID: CHARTS + ADD LOG ========== */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 0.7fr",
            gap: "30px",
            alignItems: "stretch",
          }}
        >
          {/* ---------- LEFT: CHARTS ---------- */}
          <div
            className="dashboard-card left-card"
            style={{
              background: "rgba(20,15,25,0.55)",
              padding: "20px",
              borderRadius: "15px",
              border: `2px solid ${PURPLE}`,
              boxShadow: `0 0 15px ${PINK}33`,
              transition: "0.25s",
              height: "100%",
            }}
          >
            <h3
              style={{
                color: PINK,
                textShadow: `0 0 20px ${PINK}`,
                fontWeight: 900,
                marginBottom: "10px",
              }}
            >
              📊 Progress Charts
            </h3>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {/* Pie */}
              <div style={{ flex: "1 1 275px" }}>
                <h4 style={{ color: PINK, textAlign: "center" }}>
                  Workouts vs Calories
                </h4>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={pieData} outerRadius={90} dataKey="value">
                      <Cell fill={PINK} />
                      <Cell fill={PURPLE} />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Bar */}
              <div style={{ flex: "1 1 300px" }}>
                <h4 style={{ color: PINK, textAlign: "center" }}>
                  Water & Sleep
                </h4>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke={PINK} />
                    <YAxis stroke={PINK} />
                    <Bar dataKey="Water" fill={PURPLE} />
                    <Bar dataKey="Sleep" fill={PINK} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT: ADD NEW LOG ---------- */}
          <div
            className="dashboard-card right-card"
            style={{
              background: "rgba(20,15,25,0.55)",
              padding: "20px",
              borderRadius: "18px",
              border: `2px solid ${PURPLE}`,
              boxShadow: `0 0 20px ${PINK}33`,
              transition: "0.25s",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h3
              style={{
                color: PINK,
                textShadow: `0 0 3px ${PINK}`,
                textAlign: "center",
                marginBottom: "20px",
                fontWeight: 900,
              }}
            >
              ➕ Add New Log
            </h3>

            {/* Tabs */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
              {["workout", "water", "sleep", "goal"].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setFormType(t);
                    setFormData({});
                    setMessage("");
                  }}
                  style={{
                    flex: 1,
                    padding: "10px",
                    borderRadius: "10px",
                    border: "none",
                    cursor: "pointer",
                    background: formType === t ? PURPLE : "#1F1A25",
                    color: "#fff",
                    fontWeight: 700,
                    transition: ".25s",
                  }}
                >
                  {t.toUpperCase()}
                </button>
              ))}
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                flex: 1,
              }}
            >
              {formType === "workout" && (
                <>
                  <select
                    required
                    style={inputBox}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        workout_type: e.target.value,
                      })
                    }
                  >
                    <option value="">Type</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Strength">Strength</option>
                    <option value="Yoga">Yoga</option>
                    <option value="HIIT">HIIT</option>
                  </select>

                  <input
                    type="number"
                    placeholder="Duration (mins)"
                    required
                    style={inputBox}
                    onChange={(e) =>
                      setFormData({ ...formData, duration: e.target.value })
                    }
                  />

                  <input
                    type="number"
                    placeholder="Calories burned"
                    required
                    style={inputBox}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        calories_burned: e.target.value,
                      })
                    }
                  />
                </>
              )}

              {formType === "water" && (
                <input
                  type="number"
                  placeholder="Glasses"
                  required
                  style={inputBox}
                  onChange={(e) =>
                    setFormData({ ...formData, glasses: e.target.value })
                  }
                />
              )}

              {formType === "sleep" && (
                <>
                  <input
                    type="number"
                    placeholder="Hours"
                    required
                    style={inputBox}
                    onChange={(e) =>
                      setFormData({ ...formData, hours: e.target.value })
                    }
                  />

                  <input
                    type="text"
                    placeholder="Quality (optional)"
                    style={inputBox}
                    onChange={(e) =>
                      setFormData({ ...formData, quality: e.target.value })
                    }
                  />
                </>
              )}

              {formType === "goal" && (
                <>
                  <input
                    type="text"
                    placeholder="Description"
                    required
                    style={inputBox}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                  />

                  <input
                    type="number"
                    placeholder="Target value"
                    required
                    style={inputBox}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        target_value: e.target.value,
                      })
                    }
                  />
                </>
              )}

              <button
                type="submit"
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 900,
                  background: `linear-gradient(90deg, ${PINK}, ${PURPLE})`,
                  color: "#fff",
                  boxShadow: `0 0 5px ${PINK}`,
                }}
              >
                Save
              </button>
            </form>

            {message && (
              <p
                style={{
                  textAlign: "center",
                  color: PINK,
                  marginTop: "15px",
                  fontWeight: 700,
                }}
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* HOVER EFFECTS */}
      <style>
        {`
          /* Left chart card */
          .left-card {
            transform-origin: top left;
          }

          /* Right form card */
          .right-card {
            transform-origin: top right;
          }

          /* Hover Glow */
          .dashboard-card:hover {
            transform: scale(1.03);
            border-color: ${PINK};
            box-shadow: 0 0 122px ${PINK}, 0 0 122px ${PURPLE};
            transition: 0.25s ease;
          }
        `}
      </style>
    </div>
  );
};

/* Reusable Neon Input */
const inputBox = {
  padding: "12px",
  borderRadius: "10px",
  border: `2px solid ${PURPLE}`,
  background: "#0F0A15",
  color: "#fff",
};

export default Dashboard;
