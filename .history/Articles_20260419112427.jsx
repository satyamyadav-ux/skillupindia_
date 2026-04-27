import { useState, useMemo } from "react";
import { getData } from "../data/data";

export default function Articles() {
  const data = getData();
  const [search, setSearch] = useState("");

  const featured = data.articles.find((a) => a.featured);

  const filtered = useMemo(() => {
    return data.articles.filter((a) =>
      a.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data.articles]);

  return (
    <div className="container">
      <h2 style={{ margin: "32px 0" }}>📖 SkillUp Blog</h2>

      <input
        type="text"
        placeholder="🔍 Search articles..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "14px 20px",
          width: "100%",
          borderRadius: "50px",
          border: "1px solid var(--border)",
          marginBottom: "32px",
          fontSize: "15px",
        }}
      />

      {/* Featured Article */}
      {featured && (
        <div
          className="card"
          style={{
            marginBottom: "32px",
            background: "linear-gradient(135deg, var(--orange-light) 0%, white 100%)",
          }}
        >
          <span className="badge-pill">⭐ EDITOR'S PICK</span>
          <h2 style={{ margin: "12px 0" }}>{featured.title}</h2>
          <p>{featured.excerpt}</p>
          <span>⏱️ {featured.readTime}</span>
        </div>
      )}

      {/* All Articles */}
      <div className="grid-4">
        {filtered.map((a) => (
          <div className="card" key={a.id}>
            <span style={{ fontSize: "32px" }}>📖</span>
            <h3 style={{ margin: "8px 0" }}>{a.title}</h3>
            <p style={{ color: "var(--muted)" }}>{a.excerpt}</p>
            <span className="badge-pill">⏱️ {a.readTime}</span>
            <br />
            <button
              className="btn-outline-orange"
              style={{ marginTop: "12px" }}
              onClick={() => alert("Full article coming soon!")}
            >
              Read More →
            </button>
          </div>
        ))}
      </div>

      {/* Write For Us */}
      <div
        className="card"
        style={{ marginTop: "48px", background: "var(--orange-light)", textAlign: "center" }}
      >
        <h3>✍️ Write For Us</h3>
        <p style={{ margin: "12px 0" }}>
          Share your knowledge and get featured on India's #1 skill platform
        </p>
        <button
          className="btn-primary"
          onClick={() => alert("Send your article to write@skillupindia.com")}
        >
          Submit Article →
        </button>
      </div>
    </div>
  );
}