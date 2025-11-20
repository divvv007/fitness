// src/components/Goals.js
import React, { useEffect, useState } from "react";
import api from "../api";
import Navbar from "./Navbar";

/* ------------------- NEON THEME ------------------- */
const NEON_PINK = "#FF4FF8";
const NEON_PURPLE = "#9B5CF6";
const DARK = "#0A0A0A";

/* Goal Type Icons */
const TYPE_ICONS = {
  General: "🎯",
  Workout: "💪",
  Diet: "🥗",
  Water: "💧",
  Sleep: "😴",
};

/* ------------------ CONFETTI EFFECT ------------------ */
const launchConfetti = () => {
  const duration = 1500;
  const end = Date.now() + duration;

  const frame = () => {
    const c = document.createElement("div");
    const size = Math.random() * 6 + 3;

    c.style.position = "fixed";
    c.style.top = "0px";
    c.style.left = Math.random() * window.innerWidth + "px";
    c.style.width = size + "px";
    c.style.height = size + "px";
    c.style.background =
      [NEON_PINK, NEON_PURPLE][Math.floor(Math.random() * 2)];
    c.style.borderRadius = "50%";
    c.style.zIndex = 999999;
    c.style.opacity = 0.9;
    c.style.filter = `drop-shadow(0 0 6px ${c.style.background})`;
    c.style.transition = "transform 1.4s linear, opacity 1.4s";

    document.body.appendChild(c);

    setTimeout(() => {
      c.style.transform = `translateY(${window.innerHeight}px)`;
      c.style.opacity = 0;
    }, 20);

    setTimeout(() => c.remove(), 1500);

    if (Date.now() < end) requestAnimationFrame(frame);
  };

  frame();
};

/* ------------------ MAIN COMPONENT ------------------ */

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [completedGoals, setCompletedGoals] = useState([]);

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [goalType, setGoalType] = useState("General");
  const [description, setDescription] = useState("");
  const [target, setTarget] = useState("");

  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const loadData = async () => {
    try {
      const g = await api.get("goals/");
      const cg = await api.get("completed-goals/");
      setGoals(g.data);
      setCompletedGoals(cg.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  /* ADD GOAL */
  const addGoal = async (e) => {
    e.preventDefault();
    try {
      await api.post("goals/", {
        goal_type: goalType,
        description,
        target_value: Number(target),
        current_value: 0,
      });

      showToast("🎯 Goal Added!");
      setShowModal(false);
      setDescription("");
      setTarget("");
      loadData();
    } catch (err) {
      console.error(err);
      showToast("❌ Failed");
    }
  };

  /* UPDATE GOAL */
  const updateGoalValue = async (g) => {
    const val = prompt("Enter new progress:", g.current_value);
    if (!val) return;

    try {
      await api.put(`goals/${g.id}/`, {
        goal_type: g.goal_type,
        description: g.description,
        target_value: g.target_value,
        current_value: Number(val),
      });

      if (Number(val) >= g.target_value) {
        showToast("🏆 Goal Completed!");
        launchConfetti();
      }

      loadData();
    } catch (err) {
      console.error(err);
      showToast("❌ Failed");
    }
  };

  /* DELETE GOAL */
  const deleteGoal = async (id) => {
    if (!window.confirm("Delete this goal?")) return;

    try {
      await api.delete(`goals/${id}/`);
      showToast("🗑 Goal Deleted!");
      loadData();
    } catch {
      showToast("❌ Error");
    }
  };

  return (
    <div style={styles.wrapper}>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* MAIN CONTENT */}
      <div
        style={{
          ...styles.main,
          paddingTop: "80px",
          paddingLeft: sidebarOpen ? "240px" : "95px",
          transition: ".25s ease",
        }}
      >
        <h2 style={styles.heading}>🎯 Your Goals</h2>

        {/* Floating Add Button */}
        <button style={styles.floatingBtn} onClick={() => setShowModal(true)}>
          ➕
        </button>

        {/* ---------------- ACTIVE (BIGGER COL-8 CARDS) ---------------- */}
        <div style={styles.goalGrid}>
          {goals.map((g, i) => {
            const percent = Math.min(
              (g.current_value / g.target_value) * 100,
              100
            );

            return (
              <div
                key={g.id}
                style={{
                  ...styles.goalCard,
                  animation: `fadeIn .5s ease ${i * 0.1}s`,
                }}
                className="goal-hover"
              >
                <div style={styles.icon}>{TYPE_ICONS[g.goal_type]}</div>
                <h3 style={styles.goalTitle}>{g.description}</h3>

                <div style={styles.progressOuter}>
                  <div
                    style={{
                      ...styles.progressInner,
                      width: `${percent}%`,
                    }}
                  />
                </div>

                <p style={styles.progressText}>
                  {g.current_value} / {g.target_value}
                </p>

                <div style={styles.btnRow}>
                  <button style={styles.editBtn} onClick={() => updateGoalValue(g)}>
                    Edit
                  </button>
                  <button style={styles.deleteBtn} onClick={() => deleteGoal(g.id)}>
                    Del
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ---------------- COMPLETED GOALS (4 PER ROW) ---------------- */}
        <h2 style={styles.completedHeading}>🏆 Completed Goals</h2>

        <div style={styles.completedGrid}>
          {completedGoals.map((cg, i) => (
            <div
              key={cg.id}
              style={{
                ...styles.completedCard,
                animation: `fadeIn .5s ease ${i * 0.1}s`,
              }}
              className="goal-hover"
            >
              <div style={styles.icon}>{TYPE_ICONS[cg.goal_type]}</div>
              <h3 style={{ fontSize: "15px" }}>{cg.description}</h3>
              <p style={{ color: NEON_PURPLE, fontSize: "12px" }}>Completed</p>
            </div>
          ))}
        </div>
      </div>

      {/* Toast */}
      {toast && <div style={styles.toast}>{toast}</div>}

      {/* MODAL */}
      {showModal && (
        <div style={modal.overlay}>
          <div style={modal.box}>
            <h3 style={modal.title}>➕ Add Goal</h3>

            <form onSubmit={addGoal} style={modal.form}>
              <select
                style={modal.input}
                value={goalType}
                onChange={(e) => setGoalType(e.target.value)}
              >
                <option>General</option>
                <option>Workout</option>
                <option>Diet</option>
                <option>Water</option>
                <option>Sleep</option>
              </select>

              <input
                style={modal.input}
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <input
                style={modal.input}
                type="number"
                placeholder="Target"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              />

              <button style={modal.saveBtn}>Add</button>
            </form>

            <button style={modal.closeBtn} onClick={() => setShowModal(false)}>
              ✖
            </button>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .goal-hover {
            transition: 0.25s ease;
          }

          .goal-hover:hover {
            transform: scale(1.03);
            border-color: ${NEON_PINK} !important;
            box-shadow:
              0 0 5px ${NEON_PINK},
              0 0 5px ${NEON_PURPLE};
          }
        `}
      </style>
    </div>
  );
};

/* ---------------- STYLES ---------------- */

const styles = {
  wrapper: { display: "flex", minHeight: "100vh", background: DARK, color: "#fff" },

  main: { flex: 1, padding: "30px" },

  heading: {
    fontSize: "32px",
    marginLeft: "50px",
    fontWeight: 900,
    color: NEON_PINK,
    textShadow: `0 0 18px ${NEON_PURPLE}`,
  },

  /* ACTIVE GOALS — BIG COL-8 CARDS */
  goalGrid: {
    display: "flex",
    flexDirection: "column",
    marginLeft: "50px",
    gap: "25px",
  },

  goalCard: {
    width: "100%",        // ⭐ Bigger (col-8 style)
    maxWidth: "1200px",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "16px",
    padding: "18px",
    border: `2px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 2px ${NEON_PINK}55`,
    textAlign: "center",
  },

  icon: {
    fontSize: "32px",
    marginBottom: "8px",
  },

  goalTitle: { fontSize: "18px", fontWeight: 700 },

  progressOuter: {
    height: "10px",
    background: "#222",
    borderRadius: "8px",
    marginTop: "12px",
    overflow: "hidden",
  },

  progressInner: {
    height: "10px",
    background: `linear-gradient(90deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    borderRadius: "8px",
    transition: "width 1s ease",
  },

  progressText: {
    marginTop: 8,
    color: NEON_PURPLE,
    fontSize: "14px",
  },

  btnRow: { display: "flex", gap: "10px", marginTop: "14px" },

  editBtn: {
    flex: 1,
    background: NEON_PURPLE,
    padding: "8px",
    color: "#fff",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },

  deleteBtn: {
    flex: 1,
    background: "#ff3b5f",
    padding: "8px",
    color: "#fff",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },

  /* COMPLETED GOALS — 4 IN ONE ROW */
  completedHeading: {
    marginTop: "40px",
    marginLeft: "50px",
    fontSize: "26px",
    color: NEON_PINK,
    textShadow: `0 0 16px ${NEON_PURPLE}`,
  },

  completedGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",    // ⭐ 4 per row
    gap: "20px",
    marginTop: "15px",
    marginLeft: "50px",
  },

  completedCard: {
    background: "rgba(255, 255, 255, 0.07)",
    border: `2px solid ${NEON_PINK}`,
    padding: "22px",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: `0 0 2px ${NEON_PURPLE}`,
    minHeight: "130px",
  },

  toast: {
    position: "fixed",
    top: "20px",
    right: "20px",
    background: NEON_PINK,
    padding: "14px 22px",
    borderRadius: "12px",
    fontWeight: 900,
    color: "#000",
    boxShadow: `0 0 18px ${NEON_PINK}`,
    zIndex: 999999,
  },

  floatingBtn: {
    position: "fixed",
    bottom: "25px",
    right: "25px",
    background: `linear-gradient(135deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    borderRadius: "50%",
    width: "56px",
    height: "56px",
    fontSize: "26px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    boxShadow: `0 0 22px ${NEON_PINK}`,
    zIndex: 9999,
  },
};

/* ---------------- MODAL ---------------- */

const modal = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backdropFilter: "blur(5px)",
    zIndex: 9999,
  },

  box: {
    background: "rgba(255,255,255,0.08)",
    border: `2px solid ${NEON_PURPLE}`,
    padding: "20px",
    borderRadius: "16px",
    width: "350px",
    position: "relative",
    boxShadow: `0 0 20px ${NEON_PINK}`,
  },

  title: {
    color: "#fff",
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "10px",
    background: "#111",
    borderRadius: "8px",
    border: `1px solid ${NEON_PURPLE}`,
    color: "#fff",
    fontSize: "15px",
  },

  saveBtn: {
    background: `linear-gradient(135deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 800,
  },

  closeBtn: {
    position: "absolute",
    top: "10px",
    right: "10px",
    color: "#fff",
    background: "transparent",
    border: "none",
    fontSize: "20px",
    cursor: "pointer",
  },
};

export default Goals;
