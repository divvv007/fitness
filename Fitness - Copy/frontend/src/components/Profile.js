// src/components/Profile.js
import React, { useEffect, useState } from "react";
import api from "../api";
import Navbar from "./Navbar";

/* Neon Colors */
const NEON_PINK = "#FF4FF8";
const NEON_PURPLE = "#9B5CF6";

const Profile = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [profile, setProfile] = useState({
    age: "",
    height: "",
    weight: "",
    fitness_level: "",
    six_am_consent: false,
    daily_category: "motivation",
    bmi: "",
  });

  const [message, setMessage] = useState("");

  /* ---------------- Fetch Profile ---------------- */
  const loadProfile = async () => {
    try {
      const res = await api.get("profile/");
      setProfile(res.data);
    } catch (err) {
      console.log("Profile Load Error", err);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  /* ---------------- BMI CHECK BUTTON ---------------- */
  const handleCheckBMI = () => {
    const h = Number(profile.height);
    const w = Number(profile.weight);

    if (h > 0 && w > 0) {
      const bmiValue = (w / ((h / 100) ** 2)).toFixed(1);
      setProfile((prev) => ({ ...prev, bmi: bmiValue }));
      setMessage(`✅ Your BMI is ${bmiValue}`);
    } else {
      setMessage("❌ Enter valid height & weight!");
    }

    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div style={styles.wrapper}>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div
        style={{
          ...styles.main,
          marginLeft: sidebarOpen ? "220px" : "75px",
        }}
      >
        <h2 style={styles.heading}>👤 Your Profile</h2>

        <div style={styles.cardWrapper}>
          <div className="profile-card neon-card" style={styles.card}>
            <form style={styles.form}>
              {/* AGE */}
              <div style={styles.field}>
                <label style={styles.label}>Age</label>
                <input
                  type="number"
                  value={profile.age || ""}
                  onChange={(e) =>
                    setProfile({ ...profile, age: e.target.value })
                  }
                  style={styles.input}
                />
              </div>

              {/* HEIGHT */}
              <div style={styles.field}>
                <label style={styles.label}>Height (cm)</label>
                <input
                  type="number"
                  value={profile.height || ""}
                  onChange={(e) =>
                    setProfile({ ...profile, height: e.target.value })
                  }
                  style={styles.input}
                />
              </div>

              {/* WEIGHT */}
              <div style={styles.field}>
                <label style={styles.label}>Weight (kg)</label>
                <input
                  type="number"
                  value={profile.weight || ""}
                  onChange={(e) =>
                    setProfile({ ...profile, weight: e.target.value })
                  }
                  style={styles.input}
                />
              </div>

              {/* FITNESS LEVEL */}
              <div style={styles.field}>
                <label style={styles.label}>Fitness Level</label>
                <select
                  value={profile.fitness_level || ""}
                  onChange={(e) =>
                    setProfile({ ...profile, fitness_level: e.target.value })
                  }
                  style={styles.input}
                >
                  <option value="">Select Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              {/* CONSENT */}
              <div style={styles.field}>
                <label style={styles.label}>Receive 6AM Tips?</label>
                <select
                  value={profile.six_am_consent}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      six_am_consent: e.target.value === "true",
                    })
                  }
                  style={styles.input}
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </div>

              {/* CATEGORY */}
              <div style={styles.field}>
                <label style={styles.label}>Preferred Category</label>
                <select
                  value={profile.daily_category || ""}
                  onChange={(e) =>
                    setProfile({ ...profile, daily_category: e.target.value })
                  }
                  style={styles.input}
                >
                  <option value="motivation">Motivation</option>
                  <option value="fitness">Fitness</option>
                  <option value="diet">Diet</option>
                  <option value="quotes">Quotes</option>
                </select>
              </div>

              {/* BMI BOX */}
              <div style={styles.bmiBox}>
                <h3 style={styles.bmiLabel}>Your BMI</h3>
                <p style={styles.bmiValue}>{profile.bmi || "—"}</p>
              </div>

              {/* ⭐ BMI CHECK BUTTON */}
              <button
                style={styles.saveBtn}
                className="neon-btn"
                type="button"
                onClick={handleCheckBMI}
              >
                Check BMI
              </button>

              {message && <p style={styles.message}>{message}</p>}
            </form>
          </div>
        </div>
      </div>

      {/* Hover Effects */}
      <style>
        {`
          .profile-card {
            transition: 0.3s ease;
          }
          .profile-card:hover {
            transform: scale(1.03);
            box-shadow:
              0 0 18px ${NEON_PINK},
              0 0 28px ${NEON_PURPLE};
            border: 2px solid ${NEON_PINK};
          }

          .neon-btn:hover {
            transform: scale(1.05);
            box-shadow:
              0 0 12px ${NEON_PINK},
              0 0 18px ${NEON_PURPLE};
          }
        `}
      </style>
    </div>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#000",
  },

  main: {
    flex: 1,
    padding: "35px",
    color: "#fff",
    minHeight: "100vh",
    transition: "0.25s ease",
  },

  heading: {
    fontSize: "32px",
    fontWeight: 900,
    marginBottom: "25px",
    color: NEON_PINK,
    textShadow: `0 0 22px ${NEON_PINK}`,
  },

  cardWrapper: {
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "700px",
    background: "rgba(20, 15, 25, 0.75)",
    padding: "35px",
    borderRadius: "22px",
    border: `2px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 25px ${NEON_PURPLE}`,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    color: NEON_PINK,
    fontWeight: 700,
  },

  input: {
    padding: "12px",
    borderRadius: "12px",
    border: `2px solid ${NEON_PURPLE}`,
    background: "rgba(40,20,50,0.6)",
    color: "#fff",
    fontSize: "16px",
  },

  bmiBox: {
    background: "rgba(35,20,45,0.7)",
    padding: "18px",
    borderRadius: "12px",
    border: `1px solid ${NEON_PURPLE}`,
    textAlign: "center",
  },

  bmiLabel: {
    fontSize: "18px",
    color: NEON_PURPLE,
  },

  bmiValue: {
    fontSize: "36px",
    color: NEON_PINK,
    fontWeight: 900,
    textShadow: `0 0 20px ${NEON_PINK}`,
  },

  saveBtn: {
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontWeight: 900,
    background: `linear-gradient(90deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    color: "#fff",
    fontSize: "18px",
  },

  message: {
    marginTop: "10px",
    textAlign: "center",
    color: NEON_PINK,
    fontWeight: 600,
  },
};

export default Profile;
