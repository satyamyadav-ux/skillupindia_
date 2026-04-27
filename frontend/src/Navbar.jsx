import { useState } from "react";

export default function Navbar({ navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <div className="logo" onClick={() => navigate("index")}>
          SkillUp <span>India</span>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          <a onClick={() => { navigate("index"); setMenuOpen(false); }}>Home</a>
          <a onClick={() => { navigate("mentors"); setMenuOpen(false); }}>Mentors</a>
          <a onClick={() => { navigate("courses"); setMenuOpen(false); }}>Courses</a>
          <a onClick={() => { navigate("career"); setMenuOpen(false); }}>Career Compass</a>
          <a onClick={() => { navigate("articles"); setMenuOpen(false); }}>Articles</a>
          <a onClick={() => { navigate("community"); setMenuOpen(false); }}>Community</a>
          <a
            className="nav-get-started"
            onClick={() => { navigate("mentors"); setMenuOpen(false); }}
          >
            Get Started
          </a>
          <a
            className="admin-link"
            onClick={() => { navigate("admin"); setMenuOpen(false); }}
          >
            Admin
          </a>
        </div>
      </div>
    </nav>
  );
}