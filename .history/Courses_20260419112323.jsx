import { useState, useMemo } from "react";
import { getData } from "../data/data";
import CourseCard from "../components/CourseCard";

const CATEGORIES = ["All", "Communication", "Finance", "Leadership", "Career", "Business", "Writing"];

export default function Courses({ navigate }) {
  const data = getData();
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return activeCategory === "All"
      ? data.courses
      : data.courses.filter((c) => c.category === activeCategory);
  }, [activeCategory, data.courses]);

  return (
    <div className="container">
      <h2 style={{ margin: "32px 0" }}>📚 All Courses</h2>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "32px" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`btn-outline-orange filter-cat ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-4">
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} navigate={navigate} />
        ))}
      </div>
    </div>
  );
}