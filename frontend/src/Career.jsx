import { useState } from "react";

const INTERESTS = ["Technology", "Finance", "Creative Arts", "Leadership", "Writing", "Entrepreneurship"];
const STRENGTHS = ["Problem Solving", "Communication", "Analytical", "Creativity", "Teamwork", "Resilience"];
const CAREER_PATHS = [
  { name: "Software Engineer", salary: "8-20 LPA", skills: "Coding, Problem Solving", courses: 5 },
  { name: "Product Manager", salary: "12-25 LPA", skills: "Leadership, Strategy", courses: 4 },
  { name: "Data Scientist", salary: "10-22 LPA", skills: "Analytics, Python", courses: 6 },
  { name: "Marketing Head", salary: "8-18 LPA", skills: "Communication, Creativity", courses: 4 },
  { name: "Entrepreneur", salary: "Variable", skills: "Leadership, Risk-taking", courses: 7 },
  { name: "Finance Analyst", salary: "7-15 LPA", skills: "Finance, Excel", courses: 5 },
  { name: "UX Designer", salary: "6-14 LPA", skills: "Creativity, Design", courses: 4 },
  { name: "Content Strategist", salary: "5-12 LPA", skills: "Writing, Communication", courses: 3 },
  { name: "Business Consultant", salary: "10-20 LPA", skills: "Analytical, Strategy", courses: 5 },
  { name: "HR Leader", salary: "6-15 LPA", skills: "Communication, Leadership", courses: 4 },
];

export default function Career({ navigate }) {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [selectedStrengths, setSelectedStrengths] = useState([]);
  const [showResults, setShowResults] = useState(false);

  function toggleItem(list, setList, value) {
    setList((prev) =>
      prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value]
    );
  }

  return (
    <div className="container">
      <h2 style={{ margin: "32px 0" }}>🧭 Career Compass</h2>

      {/* Quiz Section */}
      <div>
        <h3>Step 1: Select your interests (choose multiple)</h3>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", margin: "20px 0" }}>
          {INTERESTS.map((interest) => (
            <button
              key={interest}
              className={`btn-outline interest-card ${selectedInterests.includes(interest) ? "active" : ""}`}
              onClick={() => toggleItem(selectedInterests, setSelectedInterests, interest)}
            >
              {interest}
            </button>
          ))}
        </div>

        <h3>Step 2: Select your strengths</h3>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", margin: "20px 0" }}>
          {STRENGTHS.map((strength) => (
            <button
              key={strength}
              className={`btn-outline strength-card ${selectedStrengths.includes(strength) ? "active" : ""}`}
              onClick={() => toggleItem(selectedStrengths, setSelectedStrengths, strength)}
            >
              {strength}
            </button>
          ))}
        </div>

        <button
          className="btn-primary"
          style={{ margin: "24px 0" }}
          onClick={() => setShowResults(true)}
        >
          🎯 Show My Career Path
        </button>

        {showResults && (
          <div className="card" style={{ marginTop: "24px" }}>
            <h3>🎯 Your Career Matches</h3>
            {[
              { title: "Product Manager", match: 88 },
              { title: "Data Analyst", match: 76 },
              { title: "Marketing Strategist", match: 72 },
            ].map((result) => (
              <div key={result.title}>
                <strong>{result.title}</strong>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${result.match}%` }}>
                    {result.match}% Match
                  </div>
                </div>
              </div>
            ))}
            <p style={{ marginTop: "20px" }}>
              💡 Based on your interests (
              {selectedInterests.join(", ") || "none selected"}) and strengths (
              {selectedStrengths.join(", ") || "none selected"})
            </p>
          </div>
        )}
      </div>

      {/* Career Paths Grid */}
      <div style={{ marginTop: "60px" }}>
        <h3>📊 Popular Career Paths</h3>
        <div className="grid-4" style={{ marginTop: "20px" }}>
          {CAREER_PATHS.map((path) => (
            <div className="card" key={path.name}>
              <h3>{path.name}</h3>
              <p>💰 {path.salary}</p>
              <p>🎯 {path.skills}</p>
              <p>📚 {path.courses} recommended courses</p>
              <button
                className="btn-outline-orange"
                style={{ marginTop: "12px" }}
                onClick={() => navigate("courses")}
              >
                Explore Path →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}