import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

/* NEON COLORS */
const NEON_PINK = "#FF4FF8";
const NEON_PURPLE = "#9B5CF6";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("⏳ Registering...");

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}register/`, formData);
      setMessage("✅ Registered successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch {
      setMessage("❌ Registration failed. Try a different username.");
    }
  };

  return (
    <div style={styles.wrapper}>
      <div className="neon-card" style={styles.card}>
        <h2 style={styles.title}>🏋️‍♀️ Fitness Tracker</h2>
        <p style={styles.subtitle}>Create Your Account</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            required
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" className="neon-btn" style={styles.button}>
            Register
          </button>
        </form>

        <p style={styles.msg}>{message}</p>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login here
          </Link>
        </p>
      </div>

      {/* Hover Glow Effects */}
      <style>
        {`
          .neon-card {
            transition: 0.35s ease;
          }
          .neon-card:hover {
            transform: scale(1.03);
            box-shadow: 0 0 18px ${NEON_PINK}, 0 0 18px ${NEON_PURPLE};
          }

          .neon-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 0 14px ${NEON_PINK}, 0 0 14px ${NEON_PURPLE};
          }
        `}
      </style>
    </div>
  );
};

/* STYLES */
const styles = {
  wrapper: {
    height: "100vh",
    background: "#000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    background: "rgba(20, 15, 25, 0.75)",
    padding: "40px 32px",
    width: "360px",
    borderRadius: "20px",
    textAlign: "center",
    border: `2px solid ${NEON_PURPLE}`,
    boxShadow: `0 0 22px ${NEON_PURPLE}`,
  },

  title: {
    fontSize: "28px",
    marginBottom: "8px",
    color: NEON_PINK,
    textShadow: `0 0 20px ${NEON_PINK}`,
  },

  subtitle: {
    color: "#ccc",
    marginBottom: "25px",
    fontSize: "15px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "12px",
    border: `2px solid ${NEON_PURPLE}`,
    background: "rgba(25, 20, 30, 0.8)",
    color: "#fff",
    outline: "none",
  },

  button: {
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    background: `linear-gradient(90deg, ${NEON_PINK}, ${NEON_PURPLE})`,
    color: "#fff",
    fontSize: "17px",
    marginTop: "5px",
  },

  msg: {
    color: NEON_PINK,
    marginTop: "10px",
    fontWeight: 600,
  },

  footerText: {
    marginTop: "20px",
    color: "#bbb",
    fontSize: "14px",
  },

  link: {
    color: NEON_PINK,
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default Register;
