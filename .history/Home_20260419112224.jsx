import { getData } from "../data/data";
import MentorCard from "../components/MentorCard";
import CourseCard from "../components/CourseCard";

export default function Home({ navigate }) {
  const data = getData();
  const { settings } = data;
  const topMentors = data.mentors.slice(0, 3);
  const topCourses = data.courses.slice(0, 3);
  const featuredArticle = data.articles.find((a) => a.featured);
  const otherArticles = data.articles.filter((a) => !a.featured).slice(0, 2);
  const displayArticles = [featuredArticle, ...otherArticles].filter(Boolean);

  return (
    <div className="container" style={{ paddingTop: "40px" }}>
      {/* Hero Section */}
      <div className="flex-between" style={{ gap: "40px" }}>
        <div style={{ flex: 1 }}>
          <span className="badge-pill">🇮🇳 Namaste India • 10,000+ Learners</span>
          <h1 style={{ fontSize: "56px", fontWeight: 800, margin: "20px 0 16px" }}>
            {settings.heroHeading}
          </h1>
          <p style={{ fontSize: "18px", color: "var(--muted)", marginBottom: "32px" }}>
            {settings.tagline}
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => navigate("mentors")}>
              🎯 Find Mentor →
            </button>
            <button className="btn-outline" onClick={() => navigate("courses")}>
              📚 Explore Courses
            </button>
          </div>
          <div style={{ marginTop: "32px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div>👥👥👥👥👥</div>
            <span style={{ fontWeight: 600 }}>+10,000 students learning everyday</span>
          </div>
        </div>
        <div
          style={{
            flex: 0.8,
            background: "var(--orange-light)",
            borderRadius: "32px",
            padding: "24px",
          }}
        >
          <div className="card" style={{ marginBottom: "16px" }}>
            🎯 Today's Session: Public Speaking Live at 7pm
          </div>
          <div className="card" style={{ marginBottom: "16px" }}>
            ✨ +12 new skills added this week
          </div>
          <div className="card">📈 78% growth in career confidence</div>
        </div>
      </div>

      {/* Stats Bar */}
      <div
        style={{
          background: "var(--grey-bg)",
          padding: "24px",
          borderRadius: "60px",
          margin: "48px 0",
          textAlign: "center",
          fontWeight: 700,
        }}
      >
        {settings.stats}
      </div>

      {/* Why Section */}
      <h2 style={{ marginBottom: "32px" }}>Why SkillUp India? 🌟</h2>
      <div className="grid-4">
        <div className="card">
          🎯 Live 1:1 Mentorship
          <br />
          <small style={{ color: "var(--muted)" }}>Personal guidance from industry experts</small>
        </div>
        <div className="card">
          📚 Practical Skills
          <br />
          <small style={{ color: "var(--muted)" }}>Learn what actually works in real world</small>
        </div>
        <div className="card">
          🏅 Industry Certificates
          <br />
          <small style={{ color: "var(--muted)" }}>Get recognized for your skills</small>
        </div>
        <div className="card">
          🤝 Community & Hackathons
          <br />
          <small style={{ color: "var(--muted)" }}>Compete and grow together</small>
        </div>
      </div>

      {/* How It Works */}
      <h2 style={{ margin: "56px 0 24px" }}>How It Works 🚀</h2>
      <div className="flex-between" style={{ gap: "20px" }}>
        <div className="card" style={{ flex: 1, textAlign: "center" }}>
          1️⃣ Pick your passion<br />
          <small>Choose from 20+ skills</small>
        </div>
        <div className="card" style={{ flex: 1, textAlign: "center" }}>
          2️⃣ Learn from top mentors<br />
          <small>1-on-1 personalized sessions</small>
        </div>
        <div className="card" style={{ flex: 1, textAlign: "center" }}>
          3️⃣ Earn & showcase skills<br />
          <small>Get certified & get hired</small>
        </div>
      </div>

      {/* Top Mentors */}
      <div className="flex-between" style={{ margin: "48px 0 24px" }}>
        <h2>✨ Top Mentors</h2>
        <button className="btn-outline-orange" onClick={() => navigate("mentors")}>
          View All →
        </button>
      </div>
      <div className="grid-4">
        {topMentors.map((m) => (
          <MentorCard key={m.id} mentor={m} navigate={navigate} compact />
        ))}
      </div>

      {/* Top Courses */}
      <div className="flex-between" style={{ margin: "48px 0 24px" }}>
        <h2>🔥 Top Courses</h2>
        <button className="btn-outline-orange" onClick={() => navigate("courses")}>
          Explore All →
        </button>
      </div>
      <div className="grid-4">
        {topCourses.map((c) => (
          <CourseCard key={c.id} course={c} navigate={navigate} />
        ))}
      </div>

      {/* Career Compass CTA */}
      <div
        style={{
          background: "var(--orange-light)",
          borderRadius: "32px",
          padding: "40px",
          margin: "48px 0",
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div style={{ flex: 1 }}>
          <h2>🧭 Career Compass</h2>
          <p style={{ margin: "12px 0" }}>
            Discover your ideal career based on your interests & strengths. Get personalized
            recommendations!
          </p>
          <button className="btn-primary" onClick={() => navigate("career")}>
            Start Your Journey →
          </button>
        </div>
        <div style={{ fontSize: "48px" }}>🎯 10+ Career Paths</div>
      </div>

      {/* Articles */}
      <div className="flex-between" style={{ margin: "48px 0 24px" }}>
        <h2>📖 Latest Articles</h2>
        <button className="btn-outline-orange" onClick={() => navigate("articles")}>
          Read More →
        </button>
      </div>
      <div className="grid-4">
        {displayArticles.map((a) => (
          <div className="card" key={a.id}>
            <span style={{ fontSize: "32px" }}>📘</span>
            <h3 style={{ margin: "8px 0" }}>{a.title}</h3>
            <p style={{ color: "var(--muted)" }}>{a.excerpt}</p>
            <span className="badge-pill" style={{ marginTop: "8px" }}>
              ⏱️ {a.readTime}
            </span>
          </div>
        ))}
      </div>

      {/* Hackathon Banner */}
      <div
        className="card"
        style={{
          background: "linear-gradient(135deg, var(--navy) 0%, #2d2d4e 100%)",
          color: "white",
          textAlign: "center",
          margin: "48px 0",
        }}
      >
        <h2>🏆 Hackathon Alert: Code for Change 🏆</h2>
        <p style={{ margin: "12px 0" }}>Win ₹50,000 + Mentorship from industry leaders</p>
        <button className="btn-primary" onClick={() => navigate("community")}>
          Register Now →
        </button>
      </div>

      {/* Testimonials */}
      <h2 style={{ marginBottom: "24px" }}>💬 Student Voices</h2>
      <div className="grid-4">
        <div className="card">
          "The mentors changed my life! I'm now a confident speaker."
          <br />
          <strong>- Riya Sharma</strong>
        </div>
        <div className="card">
          "Got my first internship through SkillUp India's career guidance."
          <br />
          <strong>- Arjun Mehta</strong>
        </div>
        <div className="card">
          "Best decision ever. The practical skills helped me win hackathons."
          <br />
          <strong>- Kavya Nair</strong>
        </div>
      </div>

      {/* Become a Mentor CTA */}
      <div
        style={{
          background: "var(--navy)",
          color: "white",
          borderRadius: "32px",
          padding: "48px",
          textAlign: "center",
          margin: "48px 0",
        }}
      >
        <h2>🤝 Become a Mentor</h2>
        <p style={{ margin: "16px 0" }}>
          Share your knowledge and shape the future of India's youth
        </p>
        <button
          className="btn-primary"
          onClick={() => alert("Apply now: mentors@skillupindia.com")}
        >
          Apply Now →
        </button>
      </div>
    </div>
  );
}