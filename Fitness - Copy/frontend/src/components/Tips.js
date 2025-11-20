// src/components/Tips.js
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";

/* ---------------- COLORS ---------------- */
const C1 = "#FF4FF8"; // Neon Pink
const C2 = "#9B5CF6"; // Neon Purple
const C3 = "#EAB8FF"; // Soft Pink
const BG = "#0D0D0D";

/* ---------------- LOCAL TIPS ---------------- */
const localTips = [
  { id: 1, title: "Warm-Up is Essential", desc: "A 5-minute warm-up increases performance.", icon: "🔥", category: "workout" },
  { id: 2, title: "Stay Hydrated", desc: "Drink water regularly to boost endurance.", icon: "💧", category: "diet" },
  { id: 3, title: "Balanced Diet", desc: "Mix protein, carbs, and healthy fats.", icon: "🥗", category: "diet" },
  { id: 4, title: "Proper Sleep", desc: "Sleep 7–8 hours for full recovery.", icon: "😴", category: "sleep" },
  { id: 5, title: "Consistency Wins", desc: "Small progress daily → Big results.", icon: "🚀", category: "motivation" },

  { id: 100, title: "You Got This!", desc: "Your only limit is your mind.", icon: "✨", category: "motivation" },
  { id: 101, title: "Never Give Up", desc: "Push yourself, because no one else will.", icon: "🔥", category: "motivation" },
  { id: 102, title: "Keep Moving", desc: "Slow progress is still progress.", icon: "💫", category: "motivation" },
  { id: 103, title: "Discipline", desc: "Do it even when you don’t feel like it.", icon: "⚡", category: "motivation" },
  { id: 104, title: "Believe", desc: "Your future self will thank you.", icon: "🌟", category: "motivation" },

  { id: 200, title: "Success Habit", desc: "Small daily wins compound into big success.", icon: "🏆", category: "success" },
  { id: 201, title: "Trust the Process", desc: "Long-term work beats short-term motivation.", icon: "🔁", category: "success" },

  { id: 300, title: "Live Present", desc: "Focus on what you can control today.", icon: "🧘", category: "life" },
  { id: 301, title: "Gratitude", desc: "Name three things you're grateful for today.", icon: "🙏", category: "life" },

  { id: 400, title: "Train Smart", desc: "Form > weight — protect your joints.", icon: "🏋️", category: "fitness" },
  { id: 401, title: "Recovery Matters", desc: "Rest and nutrition accelerate gains.", icon: "🛌", category: "fitness" }
];

/* ---------------- PICK DAILY QUOTE ---------------- */
const pickDailyFrom = (arr) => {
  if (!arr.length) return null;
  const today = new Date().toDateString();
  const seed = today.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return arr[seed % arr.length];
};

const Tips = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [tips, setTips] = useState(localTips);
  const categories = ["all", "workout", "diet", "sleep", "motivation", "success", "life", "fitness"];
  const [filter, setFilter] = useState("all");

  const [dailyCategory, setDailyCategory] = useState(() => localStorage.getItem("dailyCategory") || "motivation");

  const [dailyQuote, setDailyQuote] = useState(() => {
    const pool = localTips.filter((t) => t.category === "motivation");
    return pickDailyFrom(pool) || localTips[0];
  });

  /* ---------------- FETCH QUOTES ---------------- */
  useEffect(() => {
    let cancelled = false;

    const fetchQuotes = async () => {
      try {
        const res = await fetch("https://type.fit/api/quotes");
        if (!res.ok) return;

        const data = await res.json();

        const mapped = data
          .filter((q) => q.text && q.text.length < 300)
          .slice(0, 200)
          .map((q, idx) => {
            const text = q.text.trim();
            const lower = text.toLowerCase();

            let category = "life";
            if (lower.includes("fitness") || lower.includes("exercise")) category = "fitness";
            else if (lower.includes("success") || lower.includes("goal")) category = "success";

            return {
              id: 10000 + idx,
              title: text.split(" ").slice(0, 6).join(" "),
              desc: text,
              icon: "✨",
              category
            };
          });

        if (!cancelled) {
          const combined = [...localTips, ...mapped];
          const seen = new Set();
          const merged = combined.filter((item) => {
            const key = item.desc.slice(0, 140);
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          });
          setTips(merged);
        }
      } catch {}
    };

    fetchQuotes();
    return () => { cancelled = true };
  }, []);

  /* ---------------- UPDATE DAILY QUOTE ---------------- */
  useEffect(() => {
    localStorage.setItem("dailyCategory", dailyCategory);
    const pool = tips.filter((t) => t.category === dailyCategory);
    setDailyQuote(pickDailyFrom(pool) || pool[0] || tips[0]);
  }, [dailyCategory, tips]);

  /* ---------------- LIKE SYSTEM ---------------- */
  const likeQuote = (quote) => {
    const existing = JSON.parse(localStorage.getItem("likedQuotes") || "[]");

    if (existing.some((q) => q.id === quote.id)) {
      alert("Already added to favorites ❤️");
      return;
    }

    const updated = [...existing, quote];
    localStorage.setItem("likedQuotes", JSON.stringify(updated));

    alert("Added to favorites ❤️");
  };

  const filteredTips = filter === "all" ? tips : tips.filter((t) => t.category === filter);

  return (
    <div style={styles.wrapper}>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div style={styles.main}>
        <h2 style={styles.heading}>💡 Daily Motivation & Fitness Tips</h2>

        {/* DAILY CARD */}
        <div style={styles.dailyCard}>
          <div style={styles.dailyTopRow}>
            <div style={styles.dailyIcon}>{dailyQuote?.icon}</div>

            <div style={{ flex: 1 }}>
              <div style={styles.dailyTitleRow}>
                <h2 style={styles.dailyTitle}>{dailyQuote?.title}</h2>

                <select
                  value={dailyCategory}
                  onChange={(e) => setDailyCategory(e.target.value)}
                  style={styles.categorySelect}
                >
                  {["motivation", "success", "life", "fitness"].map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>

              <p style={styles.dailyDesc}>{dailyQuote?.desc}</p>
            </div>
          </div>

          <div style={styles.dailyBtns}>
            <button style={styles.newBtn} onClick={() => {
              const pool = tips.filter((t) => t.category === dailyCategory);
              setDailyQuote(pool[Math.floor(Math.random() * pool.length)]);
            }}>
              🔄 New
            </button>

            <button style={styles.likeBtn} onClick={() => likeQuote(dailyQuote)}>
              ❤️ Like
            </button>
          </div>
        </div>

        {/* FILTERS */}
        <div style={styles.filterRow}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              style={{
                ...styles.filterBtn,
                background: filter === c ? `linear-gradient(135deg, ${C1}, ${C2})` : "rgba(255,255,255,0.08)"
              }}
            >
              {c === "all" ? "🌟 All" : c.toUpperCase()}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div style={styles.grid}>
          {filteredTips.map((tip) => (
            <div key={tip.id} style={styles.card} className="tip-card">
              <div style={styles.icon}>{tip.icon}</div>
              <h3 style={styles.cardTitle}>{tip.title}</h3>
              <p style={styles.desc}>{tip.desc}</p>

              <div style={styles.cardFooter}>
                <span style={styles.categoryBadge}>{tip.category.toUpperCase()}</span>

                <button style={styles.smallBtn} onClick={() => likeQuote(tip)}>
                  ❤️ Like
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .tip-card {
  transform-origin: top left; /* ⭐ Prevents overlap into sidebar */
}

.tip-card:hover {
  transform: scale(1.03);
  border-color: ${C1};
  box-shadow: 0 0 5px ${C1}, 0 0 5px ${C2};
  transition: 0.25s ease;
}

      `}</style>
    </div>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  wrapper: {
    display: "flex",
    background: BG,
    color: "white",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif"
  },

  main: {
    flex: 1,
    padding: "30px",
    marginLeft: "220px" // Does not go under navbar
  },

  heading: {
    fontSize: "30px",
    fontWeight: 900,
    marginBottom: "25px",
    color: C1,
    textShadow: `0 0 16px ${C1}`
  },

  /* DAILY CARD */
  dailyCard: {
    background: "rgba(255,255,255,0.07)",
    padding: "22px",
    borderRadius: "18px",
    border: `2px solid ${C2}`,
    boxShadow: `0 0 20px ${C1}44`,
    marginBottom: "22px",
    backdropFilter: "blur(8px)"
  },

  dailyTopRow: { display: "flex", gap: 16 },
  dailyIcon: { fontSize: 48, width: 72 },
  dailyTitleRow: { display: "flex", gap: 12, alignItems: "center" },
  dailyTitle: { fontSize: 22, margin: 0, color: C1 },
  dailyDesc: { color: C3, marginTop: 6 },

  categorySelect: {
    padding: "8px 10px",
    borderRadius: 10,
    border: `1px solid ${C2}`,
    background: "#0f0b12",
    color: "#fff",
    fontWeight: 700
  },

  dailyBtns: { display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" },

  newBtn: {
    padding: "10px 16px",
    borderRadius: 12,
    background: `linear-gradient(135deg, ${C1}, ${C2})`,
    border: "none",
    color: "#fff",
    fontWeight: 800
  },

  likeBtn: {
    padding: "10px 16px",
    borderRadius: 12,
    background: "red",
    border: "none",
    color: "white",
    fontWeight: 800,
    boxShadow: "0 0 12px red"
  },

  /* FILTERS */
  filterRow: { display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" },

  filterBtn: {
    padding: "10px 18px",
    borderRadius: 10,
    border: "none",
    color: "#fff",
    fontWeight: 700
  },

  /* GRID */
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 18
  },

  card: {
    background: "rgba(255,255,255,0.06)",
    padding: 18,
    borderRadius: 14,
    border: `2px solid ${C2}55`,
    backdropFilter: "blur(6px)"
  },

  icon: { fontSize: 34 },
  cardTitle: { fontSize: 17, color: C1, fontWeight: 800 },
  desc: { color: C3 },

  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 8
  },

  categoryBadge: {
    border: `1px solid ${C2}33`,
    padding: "6px 10px",
    borderRadius: 10,
    color: C2,
    fontWeight: 700,
    fontSize: 12
  },

  smallBtn: {
    padding: "8px 10px",
    borderRadius: 10,
    background: "red",
    color: "#fff",
    fontWeight: 700,
    border: "none"
  }
};

export default Tips;
