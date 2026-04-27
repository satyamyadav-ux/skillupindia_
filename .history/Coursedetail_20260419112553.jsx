import { getData } from "../data/data";

export default function CourseDetail({ params }) {
  const data = getData();
  const course = data.courses.find((c) => c.id === params.id);

  if (!course) {
    return (
      <div className="container">
        <h2 style={{ marginTop: "40px" }}>Course not found</h2>
      </div>
    );
  }

  const curriculum = [
    { title: "Module 1: Introduction", desc: "Get started with the basics" },
    { title: "Module 2: Core Concepts", desc: "Deep dive into practical applications" },
    { title: "Module 3: Advanced Topics", desc: "Master advanced techniques" },
  ];

  return (
    <div className="container">
      <div className="flex-between" style={{ gap: "40px", margin: "40px 0" }}>
        {/* Left: Course Info */}
        <div style={{ flex: 1.5 }}>
          <span style={{ fontSize: "64px" }}>{course.emoji}</span>
          <h1 style={{ margin: "16px 0 8px" }}>{course.title}</h1>
          <p>
            By {course.mentorName} • ⭐ 4.8 (2,345 students)
          </p>
          <p style={{ margin: "16px 0" }}>
            {course.modules} modules • {course.weeks} weeks • Certificate included
          </p>
          <div style={{ margin: "24px 0" }}>
            <h3>📚 What you'll learn</h3>
            <ul style={{ marginTop: "12px", marginLeft: "20px" }}>
              <li>Practical hands-on skills</li>
              <li>Real-world projects</li>
              <li>Industry-recognized certification</li>
            </ul>
          </div>
        </div>

        {/* Right: Enroll Card */}
        <div className="card" style={{ flex: 1, textAlign: "center", alignSelf: "flex-start" }}>
          <h2 style={{ color: "var(--orange)" }}>
            {course.free ? "FREE" : "₹" + course.price}
          </h2>
          <button
            className="btn-primary"
            style={{ width: "100%", margin: "16px 0" }}
            onClick={() =>
              alert(`Enrolled in ${course.title}! Check your dashboard.`)
            }
          >
            Start Free Trial →
          </button>
          <p>✅ Full lifetime access</p>
          <p>✅ Certificate on completion</p>
          <p>✅ Downloadable resources</p>
        </div>
      </div>

      {/* Curriculum */}
      <div style={{ margin: "48px 0" }}>
        <h3>📖 Course Curriculum</h3>
        {curriculum.map((mod, i) => (
          <details
            key={i}
            className="card"
            style={{ marginTop: "16px", cursor: "pointer" }}
          >
            <summary style={{ fontWeight: 600 }}>{mod.title}</summary>
            <p style={{ marginTop: "12px" }}>{mod.desc}</p>
          </details>
        ))}
      </div>
    </div>
  );
}