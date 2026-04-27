import { getData } from "../data/data";

const LEADERBOARD = [
  { rank: "🥇 1", user: "Ananya Sharma", xp: "12,450", badge: "🏅 Elite Learner" },
  { rank: "🥈 2", user: "Rahul Mehta", xp: "9,820", badge: "🏅 Top Mentor" },
  { rank: "🥉 3", user: "Diya Kapoor", xp: "8,100", badge: "🏅 Hackathon Winner" },
  { rank: "4", user: "Arjun Patel", xp: "7,550", badge: "🏅 Consistent Performer" },
  { rank: "5", user: "Neha Verma", xp: "6,990", badge: "🏅 Rising Star" },
];

export default function Community() {
  const data = getData();

  const badgeColor = {
    open: { bg: "#22C55E20", text: "#22C55E" },
    soon: { bg: "#FF6B3520", text: "var(--orange)" },
    past: { bg: "#6B728020", text: "var(--muted)" },
  };

  return (
    <div className="container">
      <h2 style={{ margin: "32px 0" }}>🤝 Community & Hackathons</h2>

      {/* Hackathons */}
      <div className="grid-4">
        {data.hackathons.map((h) => {
          const colors = badgeColor[h.badge] || badgeColor.past;
          return (
            <div className="card" key={h.id}>
              <span
                className="badge-pill"
                style={{ background: colors.bg, color: colors.text }}
              >
                {h.status}
              </span>
              <h3 style={{ margin: "12px 0" }}>{h.name}</h3>
              <p>🏆 {h.prize}</p>
              <p>📅 {h.date}</p>
              <button
                className="btn-primary"
                style={{ marginTop: "12px" }}
                onClick={() => alert(`Registered for ${h.name}!`)}
              >
                Register →
              </button>
            </div>
          );
        })}
      </div>

      {/* Leaderboard */}
      <div style={{ margin: "48px 0" }}>
        <h3>🏅 Top 5 Leaderboard</h3>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
            background: "var(--grey-bg)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <thead style={{ background: "var(--navy)", color: "white" }}>
            <tr>
              <th style={{ padding: "12px" }}>Rank</th>
              <th>User</th>
              <th>XP Points</th>
              <th>Badges</th>
            </tr>
          </thead>
          <tbody>
            {LEADERBOARD.map((row, i) => (
              <tr key={row.user} style={{ borderBottom: i < 4 ? "1px solid var(--border)" : "none" }}>
                <td style={{ padding: "12px" }}>{row.rank}</td>
                <td>{row.user}</td>
                <td>{row.xp}</td>
                <td>{row.badge}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Forums Coming Soon */}
      <div
        className="card"
        style={{ background: "linear-gradient(135deg, var(--orange-light) 0%, white 100%)" }}
      >
        <h3>
          💬 Discussion Forums{" "}
          <span className="badge-pill">Coming Soon 🚀</span>
        </h3>
        <p style={{ marginTop: "12px" }}>
          Connect with peers, ask questions, and grow together. Launching next month!
        </p>
      </div>
    </div>
  );
}