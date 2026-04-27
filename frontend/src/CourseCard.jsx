export default function CourseCard({ course, navigate }) {
  return (
    <div className="card">
      <div style={{ fontSize: "32px" }}>{course.emoji || "📚"}</div>
      <h3 style={{ margin: "12px 0" }}>{course.title}</h3>
      <p style={{ fontSize: "14px", color: "var(--muted)" }}>
        {course.description?.substring(0, 80)}...
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", margin: "12px 0" }}>
        <span className="badge-pill">⏱️ {course.duration}</span>
        <span style={{ fontWeight: 700, color: "var(--orange)" }}>
          {course.price === 0 ? "FREE" : `₹${course.price}`}
        </span>
      </div>
      <button
        className="btn-outline-orange"
        style={{ width: "100%", marginTop: "8px" }}
        onClick={() => navigate("course-detail", { id: course.id })}
      >
        View Course →
      </button>
    </div>
  );
}