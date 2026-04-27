export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="grid-4" style={{ color: "#ccc" }}>
          <div>
            <h4 style={{ color: "white" }}>SkillUp India</h4>
            <p>Empowering India's youth with practical skills</p>
          </div>
          <div>
            <h4 style={{ color: "white" }}>Quick Links</h4>
            <p>
              About Us
              <br />
              Contact
              <br />
              Become a Mentor
            </p>
          </div>
          <div>
            <h4 style={{ color: "white" }}>Resources</h4>
            <p>
              Blog
              <br />
              Community
              <br />
              Support
            </p>
          </div>
          <div>
            <h4 style={{ color: "white" }}>Connect</h4>
            <p>
              📧 hello@skillupindia.com
              <br />
              📞 +91 98765 43210
            </p>
          </div>
        </div>
        <hr style={{ margin: "32px 0", borderColor: "#333" }} />
        <p style={{ textAlign: "center" }}>
          ©️ 2024 SkillUp India — India's #1 skill platform for school students
        </p>
      </div>
    </footer>
  );
}