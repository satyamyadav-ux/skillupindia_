import { getData } from "../data/data";

export default function MentorDetail({ navigate, params }) {
  const data = getData();
  const mentor = data.mentors.find((m) => m.id === params.id);

  if (!mentor) {
    return (
      <div className="container">
        <h2 style={{ marginTop: "40px" }}>Mentor not found</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="flex-between" style={{ gap: "40px", margin: "40px 0" }}>
        {/* Left: Mentor Info */}
        <div style={{ flex: 1.5 }}>
          <div className="avatar-circle" style={{ width: "120px", height: "120px", fontSize: "40px" }}>
            {mentor.avatarInitials}
          </div>
          <h1 style={{ margin: "16px 0 8px" }}>{mentor.name}</h1>
          <p style={{ color: "var(--orange)", fontSize: "18px", fontWeight: 600 }}>
            {mentor.role} ★ {mentor.rating}
          </p>
          <p style={{ margin: "16px 0", lineHeight: 1.6 }}>{mentor.bio}</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "16px 0" }}>
            {mentor.tags.map((tag) => (
              <span key={tag} className="badge-pill">
                #{tag}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
            <button
              className="btn-primary"
              onClick={() =>
                navigate("videocall", { mentorId: mentor.id, mentorName: mentor.name })
              }
            >
              Book Session →
            </button>
            <button
              className="btn-outline"
              onClick={() => alert(`Message sent to ${mentor.name}`)}
            >
              💬 Send Message
            </button>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="card" style={{ flex: 1, alignSelf: "flex-start", position: "sticky", top: "100px" }}>
          <h3>📅 Book 1:1 Session</h3>
          <div style={{ margin: "16px 0" }}>
            <label>⚡ Free 30min intro</label>
            <br />
            <label>⭐ ₹299 / 60min deep session</label>
            <br />
            <label>👑 ₹799 / month (4 sessions)</label>
          </div>
          <input
            type="date"
            style={{
              padding: "10px",
              width: "100%",
              margin: "12px 0",
              borderRadius: "8px",
              border: "1px solid var(--border)",
            }}
          />
          <button
            className="btn-primary"
            style={{ width: "100%", marginTop: "12px" }}
            onClick={() => alert("Booking confirmed! You will receive a calendar invite.")}
          >
            Confirm Booking
          </button>
          <button
            className="btn-outline-orange"
            style={{ width: "100%", marginTop: "12px" }}
            onClick={() =>
              navigate("videocall", { mentorId: mentor.id, mentorName: mentor.name })
            }
          >
            📹 Start Video Call
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div style={{ margin: "48px 0" }}>
        <h3>⭐ Student Reviews</h3>
        <div className="card" style={{ marginTop: "16px" }}>
          "Amazing mentor! Helped me win my first debate competition." – Student Review ★★★★★
        </div>
        <div className="card" style={{ marginTop: "12px" }}>
          "Very patient and knowledgeable. Highly recommend!" – Student Review ★★★★★
        </div>
      </div>
    </div>
  );
}