import React from "react";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div style={{ ...styles.card, borderTop: `5px solid ${color}` }}>
      <div style={styles.icon}>{icon}</div>
      <h4>{title}</h4>
      <p style={styles.value}>{value}</p>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    width: "220px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  icon: { fontSize: "30px", marginBottom: "10px" },
  value: { fontSize: "20px", fontWeight: "bold" },
};

export default StatCard;
