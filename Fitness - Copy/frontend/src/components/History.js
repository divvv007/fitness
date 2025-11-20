import React, { useEffect, useState } from "react";
import api from "../api";
import Navbar from "./Navbar";

const C1 = "#FF4FF8";   // Hot Pink Neon
const C2 = "#B445F5";   // Purple Neon
const C3 = "#EAB8FF";   // Soft Pink
const C4 = "#1A1A1A";   // Black Background

const History = () => {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = await api.get("history/");
      setHistory(res.data);
    } catch (err) {
      console.error("❌ Failed loading history:", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const filteredHistory =
    filter === "all"
      ? history
      : history.filter((item) => item.type === filter);

  const icons = {
    workout: "💪",
    water: "💧",
    sleep: "😴",
  };

  const colors = {
    workout: C1,
    water: "#4FC3F7",
    sleep: "#A78BFA",
  };

  return (
    <div style={styles.wrapper}>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* MAIN CONTENT FIXED HERE */}
      <div
        style={{
          ...styles.main,
          paddingLeft: sidebarOpen ? "240px" : "95px",
        }}
      >
        <h2 style={styles.heading}>📅 Activity History</h2>

        <div style={styles.filterRow}>
          {["all", "workout", "water", "sleep"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                ...styles.filterBtn,
                background: filter === f ? C1 : "rgba(255,255,255,0.08)",
                boxShadow: filter === f ? `0 0 15px ${C1}` : "none",
              }}
            >
              {f === "all" ? "🌟 All" : icons[f] + " " + f}
            </button>
          ))}
        </div>

        <div style={styles.historyList}>
          {filteredHistory.length === 0 ? (
            <p style={styles.noItem}>No activity found.</p>
          ) : (
            filteredHistory.map((item) => (
              <div
                key={item.id}
                style={{
                  ...styles.card,
                  borderColor: colors[item.type] || C2,
                  boxShadow: `0 0 22px ${colors[item.type] || C2}33`,
                }}
              >
                <div style={styles.cardHeader}>
                  <span style={{ ...styles.icon, color: colors[item.type] }}>
                    {icons[item.type]}
                  </span>
                  <h3 style={styles.title}>{item.type.toUpperCase()}</h3>
                </div>

                <p style={styles.details}>
                  {item.type === "workout" && (
                    <>
                      🏋 {item.workout_type} • {item.duration} mins <br />
                      🔥 {item.calories_burned} calories
                    </>
                  )}

                  {item.type === "water" && <>{item.glasses} glasses</>}

                  {item.type === "sleep" && (
                    <>
                      😴 {item.hours} hours <br />
                      ⭐ {item.quality || "—"}
                    </>
                  )}
                </p>

                <p style={styles.date}>
                  📆 {new Date(item.date).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    background: C4,
    color: "white",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    marginLeft:"50px"
  },

  main: {
    flex: 1,
    padding: "30px",
    paddingTop: "80px",  // ⭐ Prevent overlap with top button
    transition: "0.3s ease",
  },

  heading: {
    fontSize: "28px",
    fontWeight: 800,
    marginBottom: "20px",
    color: C1,
    textShadow: `0 0 14px ${C2}`,
  },

  filterRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "25px",
    flexWrap: "wrap",
  },

  filterBtn: {
    padding: "10px 18px",
    borderRadius: "10px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
    background: "rgba(255,255,255,0.05)",
    transition: "0.3s",
  },

  historyList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    border: "2px solid",
    padding: "18px",
    borderRadius: "14px",
    backdropFilter: "blur(6px)",
    transition: "0.25s",
  },

  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "10px",
  },

  icon: { fontSize: "26px" },

  title: { fontSize: "18px", fontWeight: 700 },

  details: {
    marginBottom: "10px",
    lineHeight: "1.5",
    color: C3,
  },

  date: { fontSize: "14px", color: "#bbb" },

  noItem: { textAlign: "center", marginTop: "50px", color: "#aaa" },
};

export default History;
