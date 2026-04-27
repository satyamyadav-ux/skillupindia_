import { useState, useMemo } from "react";
import { getData } from "../data/data";
import MentorCard from "../components/MentorCard";

const CATEGORIES = ["All", "Public Speaking", "Career Coach", "Finance", "Leadership", "Tech", "Communication"];

export default function Mentors({ navigate }) {
  const data = getData();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return data.mentors.filter((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.role.toLowerCase().includes(search.toLowerCase()) ||
        m.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === "All" || m.role === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory, data.mentors]);

  return (
    <div className="container">
      <h2 style={{ margin: "32px 0" }}>🎯 Find Your Perfect Mentor</h2>

      <input
        type="text"
        placeholder="🔍 Search by name, role, or skill..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "14px 20px",
          width: "100%",
          borderRadius: "50px",
          border: "1px solid var(--border)",
          marginBottom: "20px",
          fontSize: "15px",
        }}
      />

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "32px" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`btn-outline-orange filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: "var(--muted)", textAlign: "center", margin: "48px 0" }}>
          No mentors found. Try a different search.
        </p>
      ) : (
        <div className="grid-4">
          {filtered.map((m) => (
            <MentorCard key={m.id} mentor={m} navigate={navigate} />
          ))}
        </div>
      )}
    </div>
  );
}