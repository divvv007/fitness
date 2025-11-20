// src/components/Navbar.js
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

/* Neon Colors */
const NEON_PINK = "#FF4FF8";
const NEON_PURPLE = "#9B5CF6";

const Navbar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      {/* 🔥 FIXED TOP RIGHT LOGOUT BUTTON */}
      <button style={styles.topLogoutBtn} onClick={handleLogout}>
        🚪 Logout
      </button>

      {/* ⭐ FIXED SIDEBAR */}
      <div
        style={{
          ...styles.sidebar,
          width: sidebarOpen ? "220px" : "75px",
        }}
      >
        {/* ⭐ Restored Arrow Toggle (Inside Sidebar — NO OVERLAP, Fully Clickable) */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={styles.toggleBtn}
        >
          {sidebarOpen ? "🡐" : "🡒"}
        </button>

        {/* Logo text only when open */}
        {sidebarOpen && <h2 style={styles.logo}>FitTrack</h2>}

        {/* Navigation */}
        <nav style={styles.nav}>
          {[
            ["Dashboard", "/dashboard", "🏠"],
            ["Profile", "/profile", "👤"],
            ["Goals", "/goals", "🎯"],
            ["History", "/history", "📅"],
            ["Reports", "/reports", "📊"],
            ["Streak", "/streaktracker", "🔥"],
            ["Tips", "/tips", "💡"],
          ].map(([label, path, icon], idx) => (
            <NavLink
              key={idx}
              to={path}
              style={({ isActive }) => ({
                ...styles.navItem,
                background: isActive
                  ? `linear-gradient(90deg, ${NEON_PINK}, ${NEON_PURPLE})`
                  : "rgba(40, 25, 45, 0.65)",
                boxShadow: isActive ? styles.glow : "none",
                paddingLeft: sidebarOpen ? "15px" : "0",
                textAlign: sidebarOpen ? "left" : "center",
              })}
            >
              {icon} {sidebarOpen && label}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
};

/* ---------- Styles ---------- */
const styles = {
  sidebar: {
    background: `linear-gradient(160deg, #0A0A0F, #1A1222, #0A0A0F)`,
    color: "white",
    display: "flex",
    flexDirection: "column",
    padding: "20px 10px",
    borderRight: `2px solid ${NEON_PURPLE}`,
    backdropFilter: "blur(12px)",
    boxShadow: `0 0 10px ${NEON_PINK}66`,
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    transition: "width 0.35s ease",
    zIndex: 9999,
  },

  /* ⭐ FIXED TOP RIGHT BUTTON */
  topLogoutBtn: {
    position: "fixed",
    top: "15px",
    right: "25px",
    background: `linear-gradient(135deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    color: "#fff",
    padding: "10px 22px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: 800,
    boxShadow: `0 0 2px ${NEON_PINK}`,
    zIndex: 2000,
  },

  /* ⭐ RESTORED ARROW BUTTON — NOW INSIDE SIDEBAR */
  toggleBtn: {
    background: `linear-gradient(135deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "8px 14px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: `0 0 5px ${NEON_PINK}`,
    marginBottom: "20px",
    alignSelf: "flex-end", // inside sidebar safely
    zIndex: 5,
  },

  logo: {
    marginBottom: "40px",
    fontSize: "22px",
    fontWeight: 900,
    textAlign: "center",
    color: NEON_PINK,
    textShadow: `0 0 12px ${NEON_PINK}`,
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    width: "100%",
  },

  navItem: {
    padding: "12px",
    borderRadius: "10px",
    color: "#fff",
    textDecoration: "none",
    transition: "0.25s ease",
    fontWeight: 600,
  },

  glow: `0 0 2px ${NEON_PINK}`,
};

export default Navbar;
