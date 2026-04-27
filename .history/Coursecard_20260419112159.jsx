export default function CourseCard({ course, navigate }) {
  return (
    <div className="card">
      <span style={{ fontSize: "48px" }}>{course.emoji}</span>
      <h3 style={{ margin: "12px 0" }}>{course.title}</h3>
      <p style={{ color: "var(--muted)" }}>by {course.mentorName}</p>
      <p>
        {course.modules} modules • {course.weeks} weeks
      </p>
      <p>
        <strong style={{ color: course.free ? "var(--green)" : "var(--orange)" }}>
          {course.free ? "FREE" : "₹" + course.price}
        </strong>
      </p>
      <button
        className="btn-primary"
        style={{ marginTop: "12px" }}
        onClick={() => navigate("course-detail", { id: course.id })}
      >
        Enroll Now →
      </button>
    </div>
  );
}