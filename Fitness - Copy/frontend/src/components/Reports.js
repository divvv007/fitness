// src/components/Report.js
import React, { useEffect, useState } from "react";
import api from "../api";
import Navbar from "./Navbar";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  Bar,
  ResponsiveContainer
} from "recharts";

/* ---------------------------------------------
   NEON PINK + PURPLE THEME
---------------------------------------------- */
const NEON_PINK = "#FF4FF8";
const NEON_PURPLE = "#9B5CF6";
const DARK = "#0A0A0A";

/* ---------------------------------------------
   MAIN COMPONENT
---------------------------------------------- */
const Report = () => {
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState(null);
  const [openSection, setOpenSection] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const loadHistory = async () => {
    try {
      const res = await api.get("history/");
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to load history", err);
    }
  };

  const loadSummary = async () => {
    try {
      const res = await api.get("summary/");
      setSummary(res.data);
    } catch (err) {
      console.error("Failed to load summary", err);
    }
  };

  useEffect(() => {
    loadHistory();
    loadSummary();
  }, []);

  if (!summary) return <p style={styles.loading}>Loading charts...</p>;

  const pieData = [
    { name: "Workouts", value: summary.total_workouts },
    { name: "Calories", value: summary.total_calories }
  ];

  const barData = [
    {
      name: "Today",
      Water: summary.water_today,
      Sleep: summary.sleep_hours
    }
  ];

  return (
    <div style={styles.wrapper}>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* ⭐ Dynamic marginLeft Fix */}
      <div style={styles.main(sidebarOpen)}>
        <h2 style={styles.heading}>📊 Activity Report</h2>

        {/* 🔥 OVERVIEW CHART BOX */}
        <div className="report-box" style={styles.chartContainer}>
          <h3 style={styles.chartTitle}>📈 Progress Overview</h3>

          <div style={styles.chartGrid}>
            {/* PIE CHART */}
            <div className="chart-hover" style={styles.chartBox}>
              <h4 style={styles.subTitle}>Workouts vs Calories</h4>

              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={pieData} outerRadius={85} dataKey="value">
                    <Cell fill={NEON_PINK} />
                    <Cell fill={NEON_PURPLE} />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* BAR CHART */}
            <div className="chart-hover" style={styles.chartBox}>
              <h4 style={styles.subTitle}>Water & Sleep</h4>

              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke={NEON_PINK} />
                  <YAxis stroke={NEON_PINK} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Water" fill={NEON_PURPLE} />
                  <Bar dataKey="Sleep" fill={NEON_PINK} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ---------- SECTIONS ---------- */}
        <Section
          title="💪 Workout History"
          open={openSection === "workouts"}
          onClick={() => toggleSection("workouts")}
          data={history.workouts}
          type="workout"
        />

        <Section
          title="💧 Water Intake"
          open={openSection === "water"}
          onClick={() => toggleSection("water")}
          data={history.water}
          type="water"
        />

        <Section
          title="😴 Sleep Tracking"
          open={openSection === "sleep"}
          onClick={() => toggleSection("sleep")}
          data={history.sleep}
          type="sleep"
        />

        <Section
          title="🎯 Goals Progress"
          open={openSection === "goals"}
          onClick={() => toggleSection("goals")}
          data={history.goals}
          type="goal"
        />
      </div>

      {/* ⭐ HOVER ANIMATIONS */}
      <style>{`
        .report-card {
          transform-origin: center;
          transform: scale(0.98);
          transition: 0.25s ease;
        }

        .report-card:hover {
          transform: scale(1.03);
          border-color: ${NEON_PINK};
          box-shadow: 0 0 12px ${NEON_PINK}, 0 0 10px ${NEON_PURPLE};
          cursor: pointer;
        }

        .chart-hover {
          transform-origin: center;
          transition: 0.25s ease;
        }

        .chart-hover:hover {
          transform: scale(1.03);
          border-color: ${NEON_PINK};
          box-shadow: 0 0 15px ${NEON_PINK}, 0 0 12px ${NEON_PURPLE};
        }

        .report-box {
          transform-origin: center;
          transition: 0.25s ease;
        }

        .report-box:hover {
          transform: scale(1.01);
          box-shadow: 0 0 20px ${NEON_PINK}, 0 0 15px ${NEON_PURPLE};
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

/* ---------------------------------------------
   SECTION COMPONENT
---------------------------------------------- */
const Section = ({ title, open, onClick, data, type }) => (
  <div style={styles.section}>
    <div style={styles.sectionHeader} onClick={onClick}>
      <span>{title}</span>
      <span style={styles.arrow}>{open ? "▲" : "▼"}</span>
    </div>

    {open && (
      <div style={styles.sectionBody}>
        {data?.length ? (
          data.map((item, i) => (
            <div
              key={i}
              className="report-card"
              style={{
                ...styles.card,
                animation: `fadeIn 0.5s ease ${i * 0.08}s`
              }}
            >
              {type === "workout" && (
                <>
                  <h4 style={styles.cardTitle}>{item.workout_type}</h4>
                  <p>Duration: {item.duration} mins</p>
                  <p>Calories: {item.calories_burned}</p>
                </>
              )}

              {type === "water" && (
                <>
                  <h4 style={styles.cardTitle}>Water Log</h4>
                  <p>Glasses: {item.glasses}</p>
                </>
              )}

              {type === "sleep" && (
                <>
                  <h4 style={styles.cardTitle}>Sleep Log</h4>
                  <p>Hours: {item.hours}</p>
                  <p>Quality: {item.quality || "Normal"}</p>
                </>
              )}

              {type === "goal" && (
                <>
                  <h4 style={styles.cardTitle}>{item.description}</h4>
                  <p>{item.current_value} / {item.target_value}</p>
                </>
              )}

              <p style={styles.date}>{item.date}</p>
            </div>
          ))
        ) : (
          <p style={styles.empty}>No records found.</p>
        )}
      </div>
    )}
  </div>
);

/* ---------------------------------------------
   STYLES
---------------------------------------------- */
const styles = {
  wrapper: {
    display: "flex",
    background: DARK,
    minHeight: "100vh",
    color: "#fff",
  },

  main: (sidebarOpen) => ({
    flex: 1,
    padding: "32px",
    marginLeft: sidebarOpen ? "220px" : "75px",
    transition: "0.3s ease",
  }),

  heading: {
    fontSize: "32px",
    fontWeight: 900,
    color: NEON_PINK,
    textShadow: `0 0 1px ${NEON_PURPLE}`,
    marginBottom: "25px",
  },

  chartContainer: {
    background: "rgba(255,255,255,0.06)",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: `0 0 5px ${NEON_PINK}55`,
    border: `2px solid ${NEON_PURPLE}`,
    marginBottom: "30px",
  },

  chartTitle: {
    textAlign: "center",
    fontSize: "22px",
    fontWeight: 800,
    color: NEON_PINK,
    textShadow: `0 0 1px ${NEON_PURPLE}`,
    marginBottom: "15px",
  },

  chartGrid: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap",
  },

  chartBox: {
    flex: "1 1 330px",
    minWidth: "300px",
    background: "rgba(0,0,0,0.4)",
    borderRadius: "16px",
    padding: "18px",
    border: `2px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 8px ${NEON_PINK}33`,
  },

  subTitle: {
    textAlign: "center",
    color: NEON_PURPLE,
    fontWeight: 700,
    marginBottom: 10,
  },

  section: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "16px",
    border: `2px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 5px ${NEON_PINK}33`,
    marginBottom: "28px",
    overflow: "hidden",
  },

  sectionHeader: {
    padding: "14px 20px",
    fontSize: "18px",
    fontWeight: 700,
    display: "flex",
    justifyContent: "space-between",
    cursor: "pointer",
  },

  sectionBody: {
    padding: "15px 20px",
  },

  card: {
    padding: "16px",
    marginBottom: "14px",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "14px",
    border: `1px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 5px ${NEON_PINK}44`,
  },

  cardTitle: {
    fontSize: "17px",
    fontWeight: 800,
    color: NEON_PINK,
    marginBottom: 6,
  },

  date: {
    marginTop: 10,
    color: "#bbb",
    fontSize: "13px",
  },

  empty: {
    color: "#bbb",
    fontStyle: "italic",
  },

  loading: {
    marginTop: "60px",
    textAlign: "center",
    color: NEON_PINK,
  },
};

export default Report;
