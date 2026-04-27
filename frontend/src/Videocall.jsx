import { useState } from "react";

export default function VideoCall({ navigate, params }) {
  const mentorName = params?.mentorName || "Mentor";
  const [roomCode] = useState(`skillup-${Math.floor(Math.random() * 10000)}`);
  const [callStarted, setCallStarted] = useState(false);

  function copyCode() {
    navigator.clipboard.writeText(roomCode);
    alert("Room code copied! Share with your mentor.");
  }

  function startCall() {
    alert(
      "In a production environment, this would initiate a PeerJS video call. For demo purposes, share the room code with your mentor!"
    );
    setCallStarted(true);
  }

  function endCall() {
    alert("Call ended");
    navigate("index");
  }

  return (
    <div style={{ background: "#0f0f1a", minHeight: "100vh", color: "white" }}>
      <div className="container" style={{ padding: "40px 20px" }}>
        <h2>📹 Video Call with {mentorName}</h2>

        <div className="card" style={{ margin: "32px 0", background: "#1a1a2e" }}>
          <h3 style={{ color: "white" }}>Join Session</h3>
          <input
            type="text"
            value={roomCode}
            readOnly
            style={{
              padding: "12px",
              width: "100%",
              margin: "12px 0",
              borderRadius: "8px",
              background: "#2d2d4e",
              border: "none",
              color: "white",
              fontSize: "16px",
            }}
          />
          <button className="btn-outline-orange" onClick={copyCode}>
            📋 Copy Room Code
          </button>
          <button
            className="btn-primary"
            style={{ marginLeft: "12px" }}
            onClick={startCall}
          >
            🎥 Start Call
          </button>
        </div>

        {callStarted && (
          <div>
            <div
              style={{
                background: "#1a1a2e",
                borderRadius: "16px",
                height: "400px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                color: "#aaa",
              }}
            >
              📹 Remote Video Feed
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                marginTop: "24px",
              }}
            >
              <button
                className="btn-outline-orange"
                onClick={() => alert("Mic toggled")}
              >
                🎤 Mic
              </button>
              <button
                className="btn-outline-orange"
                onClick={() => alert("Camera toggled")}
              >
                📷 Camera
              </button>
              <button className="btn-primary" onClick={endCall}>
                🔴 End Call
              </button>
            </div>
          </div>
        )}

        <div
          className="card"
          style={{ marginTop: "32px", textAlign: "center", background: "#1a1a2e", color: "white" }}
        >
          💡 Tip: Share the room code with your mentor to start the peer-to-peer call
        </div>
      </div>
    </div>
  );
}