import { useState } from "react";
import { getData, setData } from "../data/data";

const ADMIN_PASSWORD = "skillup2025";

export default function Admin({ navigate }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("mentors");
  const [settingsForm, setSettingsForm] = useState(null);

  function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      const data = getData();
      setSettingsForm({ ...data.settings });
      setAuthenticated(true);
    } else {
      alert("Wrong password!");
    }
  }

  function saveSettings() {
    const data = getData();
    data.settings = { ...settingsForm };
    setData(data);
    alert("Settings saved! Changes will reflect on homepage.");
    navigate("index");
  }

  if (!authenticated) {
    return (
      <div className="container" style={{ maxWidth: "400px", marginTop: "80px" }}>
        <div className="card">
          <h2 style={{ marginBottom: "24px" }}>🔒 Admin Login</h2>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={{
              padding: "12px",
              width: "100%",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              marginBottom: "16px",
              fontSize: "15px",
            }}
          />
          <button className="btn-primary" style={{ width: "100%" }} onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    );
  }

  const data = getData();

  return (
    <div className="container">
      <h2 style={{ margin: "32px 0" }}>🔧 Admin Dashboard</h2>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "32px" }}>
        {["mentors", "courses", "settings"].map((tab) => (
          <button
            key={tab}
            className={`btn-outline ${activeTab === tab ? "active" : ""}`}
            style={activeTab === tab ? { background: "var(--navy)", color: "white" } : {}}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "mentors" ? "👥 Manage Mentors" : tab === "courses" ? "📚 Manage Courses" : "⚙️ Settings"}
          </button>
        ))}
      </div>

      {/* Mentors Tab */}
      {activeTab === "mentors" && (
        <div>
          <h3>Mentors List</h3>
          {data.mentors.map((m) => (
            <div
              className="card"
              key={m.id}
              style={{ margin: "8px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}
            >
              <span>
                <strong>{m.name}</strong> – {m.role}
              </span>
              <button
                className="btn-outline-orange"
                onClick={() => alert(`Edit mentor: ${m.name}`)}
              >
                ✏️ Edit
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Courses Tab */}
      {activeTab === "courses" && (
        <div>
          <h3>Courses List</h3>
          {data.courses.map((c) => (
            <div
              className="card"
              key={c.id}
              style={{ margin: "8px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}
            >
              <span>
                <strong>{c.title}</strong> – {c.free ? "FREE" : "₹" + c.price}
              </span>
              <button
                className="btn-outline-orange"
                onClick={() => alert(`Edit course: ${c.title}`)}
              >
                ✏️ Edit
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === "settings" && settingsForm && (
        <div className="card">
          <h3>Edit Settings</h3>
          {[
            { label: "Hero Heading", field: "heroHeading" },
            { label: "Stats Bar", field: "stats" },
            { label: "Tagline", field: "tagline" },
          ].map(({ label, field }) => (
            <div key={field}>
              <label style={{ display: "block", marginTop: "16px", fontWeight: 600 }}>
                {label}:
              </label>
              <input
                value={settingsForm[field]}
                onChange={(e) =>
                  setSettingsForm((prev) => ({ ...prev, [field]: e.target.value }))
                }
                style={{
                  width: "100%",
                  margin: "8px 0",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                }}
              />
            </div>
          ))}
          <button className="btn-primary" style={{ marginTop: "20px" }} onClick={saveSettings}>
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}