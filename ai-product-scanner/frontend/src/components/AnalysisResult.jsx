import React from "react";
import VoicePlayer from "./VoicePlayer";

export default function AnalysisResult({ analysis }) {
  if (!analysis) return null;

  return (
    <div style={styles.wrapper}>
      
      {/* 🔷 HEADER CARD */}
      <div style={styles.header}>
        
        <div style={{ flex: 1 }}>
          <div style={styles.badge}>PRODUCT ANALYSIS</div>

          <h1 style={styles.title}>{analysis.productName}</h1>

          <p style={styles.desc}>{analysis.summary}</p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <VoicePlayer text={analysis.summary} />
          </div>
        </div>

        {/* 🔶 VERDICT */}
        <div style={styles.verdict}>
          <div style={styles.circle}>⚡</div>
          <div style={{ marginTop: "10px" }}>{analysis.overallRating}</div>
        </div>

      </div>

      {/* 🧪 INGREDIENTS */}
      <div style={styles.section}>
        <h3>KEY INGREDIENTS</h3>
        <div style={styles.chips}>
          {analysis.ingredients?.map((i, idx) => (
            <span key={idx} style={styles.chip}>{i}</span>
          ))}
        </div>
      </div>

      {/* ✅ ❌ CARDS */}
      <div style={styles.grid}>
        
        <div style={styles.advCard}>
          <h3>Advantages</h3>
          {analysis.advantages?.map((a, i) => (
            <div key={i} style={styles.blockGreen}>{a}</div>
          ))}
        </div>

        <div style={styles.disCard}>
          <h3>Disadvantages</h3>
          {analysis.disadvantages?.map((d, i) => (
            <div key={i} style={styles.blockRed}>{d}</div>
          ))}
        </div>

      </div>

      {/* USERS */}
      <div style={styles.grid}>
        
        <div style={styles.card}>
          <h3>Who Can Use It</h3>
          {analysis.whoCanUse?.map((x, i) => (
            <p key={i}>✔ {x}</p>
          ))}
        </div>

        <div style={styles.card}>
          <h3>Who Should Avoid It</h3>
          {analysis.whoShouldAvoid?.map((x, i) => (
            <p key={i}>⚠ {x}</p>
          ))}
        </div>

      </div>

      {/* 🧠 INSIGHTS */}
      <div style={styles.insight}>
        <h3>Deep Health Insights</h3>
        <p>{analysis.healthInsights}</p>
      </div>

    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  wrapper: {
    marginTop: "30px",
    color: "white"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    padding: "25px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #0f172a, #020617)",
    border: "1px solid #1f2937"
  },

  badge: {
    fontSize: "12px",
    background: "#1f2937",
    padding: "4px 10px",
    borderRadius: "20px",
    width: "fit-content"
  },

  title: {
    fontSize: "32px",
    fontWeight: "700"
  },

  desc: {
    opacity: 0.7,
    maxWidth: "600px"
  },

  verdict: {
    width: "120px",
    height: "160px",
    borderRadius: "20px",
    background: "#111827",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },

  circle: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "orange",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  section: {
    marginTop: "25px"
  },

  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px"
  },

  chip: {
    background: "#1f2937",
    padding: "8px 12px",
    borderRadius: "20px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px"
  },

  advCard: {
    background: "#022c22",
    padding: "20px",
    borderRadius: "15px"
  },

  disCard: {
    background: "#3f0f0f",
    padding: "20px",
    borderRadius: "15px"
  },

  blockGreen: {
    background: "#064e3b",
    padding: "10px",
    borderRadius: "10px",
    marginTop: "10px"
  },

  blockRed: {
    background: "#7f1d1d",
    padding: "10px",
    borderRadius: "10px",
    marginTop: "10px"
  },

  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "15px"
  },

  insight: {
    marginTop: "25px",
    padding: "20px",
    borderRadius: "15px",
    background: "#0f172a"
  }
};