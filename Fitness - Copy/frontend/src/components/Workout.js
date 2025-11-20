// src/components/Workout.js
import React, { useEffect, useState } from "react";
import api from "../api";
import Navbar from "./Navbar";

/* ---------- GLOBAL THEME (Matches Dashboard & Goals) ---------- */
const NEON_PINK = "#FF4FF8";
const NEON_PURPLE = "#9B5CF6";
const DARK = "#0A0A0A";

/* -------------------------------------------------------------- */

const Workout = () => {
  const [workouts, setWorkouts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [showModal, setShowModal] = useState(false);

  /* Form */
  const [workoutType, setWorkoutType] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");

  /* Toast */
  const [toast, setToast] = useState("");
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const loadWorkouts = async () => {
    try {
      const res = await api.get("workouts/");
      setWorkouts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadWorkouts();
  }, []);

  /* Add Workout */
  const addWorkout = async (e) => {
    e.preventDefault();
    try {
      await api.post("workouts/", {
        workout_type: workoutType,
        duration: Number(duration),
        calories_burned: Number(calories),
      });
      showToast("💪 Workout Added!");
      setShowModal(false);
      setWorkoutType("");
      setDuration("");
      setCalories("");
      loadWorkouts();
    } catch {
      showToast("❌ Failed");
    }
  };

  /* Delete Workout */
  const deleteWorkout = async (id) => {
    if (!window.confirm("Delete this workout?")) return;
    try {
      await api.delete(`workouts/${id}/`);
      showToast("🗑 Workout Deleted!");
      loadWorkouts();
    } catch {
      showToast("❌ Error");
    }
  };

  return (
    <div style={styles.wrapper}>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div style={styles.main}>
        <h2 style={styles.heading}>💪 Workouts</h2>

        {/* Floating Add Button */}
        <button style={styles.floatingBtn} onClick={() => setShowModal(true)}>
          ➕
        </button>

        {/* Workout List */}
        <div style={styles.grid}>
          {workouts.map((w, i) => (
            <div
              key={w.id}
              style={{
                ...styles.card,
                animation: `fadeIn .6s ease ${i * 0.1}s`,
              }}
              className="tilt-card"
            >
              <h3 style={styles.title}>{w.workout_type}</h3>

              <p style={styles.text}>⏱ Duration: {w.duration} mins</p>
              <p style={styles.text}>🔥 Calories: {w.calories_burned}</p>

              <button
                onClick={() => deleteWorkout(w.id)}
                style={styles.deleteBtn}
              >
                🗑 Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Toast */}
      {toast && <div style={styles.toast}>{toast}</div>}

      {/* Modal */}
      {showModal && (
        <div style={modal.overlay}>
          <div style={modal.box}>
            <h3 style={modal.title}>➕ Add Workout</h3>

            <form onSubmit={addWorkout} style={modal.form}>
              <select
                value={workoutType}
                style={modal.input}
                onChange={(e) => setWorkoutType(e.target.value)}
                required
              >
                <option value="">Select Type</option>
                <option>Cardio</option>
                <option>Strength</option>
                <option>Yoga</option>
                <option>HIIT</option>
              </select>

              <input
                type="number"
                placeholder="Duration (mins)"
                style={modal.input}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Calories burned"
                style={modal.input}
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                required
              />

              <button style={modal.saveBtn}>Save Workout</button>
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
            from { opacity: 0; transform: translateY(12px); }
            to { opacity: 1; transform: translateY(0); }
          }

          /* Hover Tilt */
          .tilt-card {
            transition: transform .25s ease, box-shadow .25s ease;
          }
          .tilt-card:hover {
            transform: perspective(650px) rotateX(5deg) rotateY(-6deg) scale(1.03);
            box-shadow: 0 0 25px ${NEON_PINK}, 0 0 35px ${NEON_PURPLE};
          }
        `}
      </style>
    </div>
  );
};

/* -------------------- STYLES -------------------- */
const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: DARK,
    color: "#fff",
  },

  main: { flex: 1, padding: "30px" },

  heading: {
    fontSize: "32px",
    fontWeight: 900,
    color: NEON_PINK,
    textShadow: `0 0 20px ${NEON_PURPLE}`,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "22px",
    marginTop: "20px",
  },

  card: {
    background: "rgba(255,255,255,0.06)",
    borderRadius: "18px",
    padding: "22px",
    border: `2px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 18px ${NEON_PINK}55`,
    textAlign: "center",
  },

  title: { fontSize: "20px", fontWeight: 700 },

  text: {
    marginTop: 8,
    color: NEON_PURPLE,
  },

  deleteBtn: {
    marginTop: "14px",
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#ff3b5f",
    color: "#fff",
    fontWeight: 700,
  },

  toast: {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "14px 22px",
    background: NEON_PINK,
    borderRadius: "12px",
    color: "#000",
    fontWeight: 900,
    boxShadow: `0 0 18px ${NEON_PINK}`,
  },

  floatingBtn: {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    border: "none",
    background: `linear-gradient(135deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    color: "#fff",
    cursor: "pointer",
    fontSize: "28px",
    boxShadow: `0 0 25px ${NEON_PINK}`,
  },
};

/* -------------------- MODAL -------------------- */
const modal = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(6px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },

  box: {
    background: "rgba(255,255,255,0.08)",
    border: `2px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 22px ${NEON_PINK}`,
    padding: "25px",
    borderRadius: "20px",
    width: "360px",
    position: "relative",
  },

  title: {
    textAlign: "center",
    color: "#fff",
    marginBottom: "16px",
    fontSize: "20px",
    fontWeight: 700,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    background: "#111",
    color: "#fff",
    border: `1px solid ${NEON_PURPLE}`,
  },

  saveBtn: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: `linear-gradient(135deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
  },

  closeBtn: {
    position: "absolute",
    right: "10px",
    top: "10px",
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: "20px",
    cursor: "pointer",
  },
};

export default Workout;
