import React, { useEffect, useState, useMemo } from "react";
import api from "../api";
import Navbar from "./Navbar";

// Achievement levels
const ACHIEVEMENTS = [
  { days: 1, label: "Starter", icon: "🌱", color: "#FF4FF8" },
  { days: 3, label: "Disciplined", icon: "🔥", color: "#9B5CF6" },
  { days: 7, label: "Warrior", icon: "⚔️", color: "#FF4FF8" },
  { days: 14, label: "Champion", icon: "🏆", color: "#9B5CF6" },
  { days: 30, label: "Legend", icon: "👑", color: "#FF4FF8" },
];

const StreakTracker = () => {
  const [streak, setStreak] = useState({
    current_streak: 0,
    longest_streak: 0,
  });

  const [checkedInToday, setCheckedInToday] = useState(false);
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Popup states
  const [newBadge, setNewBadge] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  // Fetch streak data
  const fetchStreak = async () => {
    try {
      const res = await api.get("streak/");
      setStreak(res.data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    fetchStreak();
  }, []);

  // Handle check-in
  const handleCheckIn = async () => {
    try {
      const res = await api.post("streak/", { achieved_today: true });
      setStreak(res.data);
      setCheckedInToday(true);
      setMessage("🔥 You checked in!");

      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  // Memo achievement badges
  const earnedBadges = useMemo(() => {
    return ACHIEVEMENTS.filter((b) => streak.current_streak >= b.days);
  }, [streak.current_streak]);

  // Detect new badge
  useEffect(() => {
    const highest = earnedBadges.at(-1);
    if (!highest) return;

    const last = localStorage.getItem("last_badge");
    if (last !== highest.label) {
      setNewBadge(highest);
      setShowPopup(true);
      localStorage.setItem("last_badge", highest.label);

      setTimeout(() => setShowPopup(false), 3000);
    }
  }, [earnedBadges]);

  return (
    <div style={{ display: "flex", background: "#0B0A0F", minHeight: "100vh" }}>
      {/* Sidebar FIXED */}
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* MAIN CONTENT FIXED */}
      <div
        style={{
          flex: 1,
          padding: "40px",
          marginLeft: sidebarOpen ? 220 : 70,
          transition: "0.25s ease",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Streak Card */}
        <div style={styles.card} className="streak-card">
          <h2 style={styles.title}>🔥 Streak Tracker</h2>

          <div style={styles.row}>
            <div>
              <h3 style={styles.label}>Current</h3>
              <p style={styles.current}>{streak.current_streak} 🔥</p>
            </div>

            <div>
              <h3 style={styles.label}>Longest</h3>
              <p style={styles.longest}>{streak.longest_streak} 🌟</p>
            </div>
          </div>

          <button
            style={{
              ...styles.btn,
              background: checkedInToday
                ? "rgba(155,92,246,0.4)"
                : "linear-gradient(135deg,#FF4FF8,#9B5CF6)",
            }}
            disabled={checkedInToday}
            onClick={handleCheckIn}
          >
            {checkedInToday ? "✔ Checked In" : "🏋️ Mark Today"}
          </button>

          <div style={styles.progressContainer}>
            <div
              style={{
                ...styles.progressBar,
                width: `${
                  Math.min(
                    (streak.current_streak / (streak.longest_streak || 1)) *
                      100,
                    100
                  )
                }%`,
              }}
            ></div>
          </div>

          {message && <p style={styles.msg}>{message}</p>}
        </div>
      </div>

      {/* Badge popup */}
      {showPopup && newBadge && (
        <div style={popupStyles.overlay}>
          <div
            style={{
              ...popupStyles.popup,
              borderColor: newBadge.color,
              boxShadow: `0 0 20px ${newBadge.color}`,
            }}
          >
            <div style={popupStyles.icon}>{newBadge.icon}</div>
            <h3 style={popupStyles.text}>New Badge!</h3>
            <p style={popupStyles.name}>{newBadge.label}</p>

            <button
              style={popupStyles.close}
              onClick={() => setShowPopup(false)}
            >
              Close ✖
            </button>
          </div>
        </div>
      )}

      {/* Hover effect */}
      <style>
        {`
          .streak-card {
            transition: 0.3s ease;
          }
          .streak-card:hover {
            transform: scale(1.05);
            box-shadow:
              0 0 18px #FF4FF8,
              0 0 18px #9B5CF6,
              0 0 30px rgba(255,79,248,0.6);
            border: 2px solid #FF4FF8 !important;
          }
        `}
      </style>
    </div>
  );
};

// Styles
const styles = {
  card: {
    width: "420px",
    padding: "30px",
    borderRadius: "18px",
    background: "rgba(20,16,30,0.8)",
    boxShadow: "0 0 5px rgba(155,92,246,0.35)",
    border: "1px solid rgba(255,79,248,0.4)",
    textAlign: "center",
  },
  title: {
    color: "#FF4FF8",
    fontSize: "26px",
    marginBottom: "18px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "25px",
  },
  label: { color: "#ccc", fontSize: "14px" },
  current: { color: "#FF4FF8", fontSize: "32px", margin: 0 },
  longest: { color: "#9B5CF6", fontSize: "32px", margin: 0 },

  btn: {
    padding: "12px",
    color: "#fff",
    border: "none",
    width: "100%",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "20px",
  },

  progressContainer: {
    background: "#1f1b24",
    height: "12px",
    width: "100%",
    borderRadius: "8px",
    overflow: "hidden",
  },
  progressBar: {
    height: "12px",
    background: "linear-gradient(135deg,#FF4FF8,#9B5CF6)",
    transition: "width .5s",
  },

  msg: {
    marginTop: "10px",
    color: "#fff",
  },
};

// popup styles
const popupStyles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    background: "#120a17",
    padding: "25px",
    width: "300px",
    borderRadius: "15px",
    textAlign: "center",
    border: "2px solid",
  },
  icon: { fontSize: "65px", marginBottom: "10px" },
  text: { color: "white", fontSize: "22px" },
  name: { color: "#FF4FF8", fontSize: "20px", fontWeight: "bold" },
  close: {
    marginTop: "12px",
    padding: "8px 18px",
    borderRadius: "10px",
    border: "1px solid #FF4FF8",
    background: "rgba(255,79,248,0.2)",
    color: "#fff",
    cursor: "pointer",
  },
};

export default StreakTracker;
