export default function MentorCard({ mentor, navigate, compact = false }) {
  return (
    <div className="card">
      <div className="avatar-circle">{mentor.avatarInitials}</div>
      <h3 style={{ margin: "12px 0" }}>{mentor.name}</h3>
      <p style={{ color: "var(--orange)" }}>
        {mentor.role} ★ {mentor.rating}
      </p>
      {!compact && (
        <p style={{ fontSize: "14px", color: "var(--muted)", margin: "8px 0" }}>
          📍 {mentor.city}
        </p>
      )}
      <p style={{ fontSize: "14px", margin: "8px 0" }}>
        {mentor.bio.substring(0, compact ? 60 : 70)}...
      </p>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "12px 0" }}>
        {mentor.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="badge-pill">
            {tag}
          </span>
        ))}
      </div>
      {compact ? (
        <button
          className="btn-outline-orange"
          style={{ marginTop: "12px" }}
          onClick={() => navigate("mentor-detail", { id: mentor.id })}
        >
          View Profile
        </button>
      ) : (
        <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
          <button
            className="btn-outline-orange"
            style={{ flex: 1 }}
            onClick={() => navigate("mentor-detail", { id: mentor.id })}
          >
            View Profile
          </button>
          <button
            className="btn-primary"
            style={{ flex: 1 }}
            onClick={() =>
              navigate("videocall", { mentorId: mentor.id, mentorName: mentor.name })
            }
          >
            Book Session
          </button>
        </div>
      )}
    </div>
  );
}