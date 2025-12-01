import React, { useEffect, useState, useRef } from "react";
import API_URL from "../config";
import "./CameraFeed.css";

const CameraFeed = () => {
  const [stats, setStats] = useState({
    people: 0,
    density: 0,
    speed: 0,
    timestamp: "",
  });

  const [cameraOn, setCameraOn] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const runningRef = useRef(false);
  const canvasRef = useRef(null);

  // ----------------------------
  //  CHECK BACKEND CONNECTION
  // ----------------------------
  const checkBackend = async () => {
    try {
      const res = await fetch(`${API_URL}/`);
      if (res.ok) {
        console.log("✅ Backend connected.");
        setBackendConnected(true);
      } else throw new Error("Backend check failed");
    } catch {
      alert("❌ Could not connect to backend. Start FastAPI first.");
      setBackendConnected(false);
    }
  };

  useEffect(() => {
    checkBackend();
  }, []);

  // ----------------------------
  // START CAMERA
  // ----------------------------
  const startCamera = async () => {
    if (!backendConnected) {
      alert("❌ Cannot start camera — backend not connected!");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;

      runningRef.current = true;
      setCameraOn(true);

      sendFrame();
    } catch (err) {
      alert("❌ Please allow camera access.");
      console.error("Camera error:", err);
    }
  };

  // ----------------------------
  // STOP CAMERA
  // ----------------------------
  const stopCamera = () => {
    runningRef.current = false;
    setCameraOn(false);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    console.log("⏹ Camera stopped.");
  };

  // ----------------------------
  // SEND FRAME TO BACKEND
  // ----------------------------
  const sendFrame = async () => {
    if (!runningRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!video.videoWidth) {
      requestAnimationFrame(sendFrame);
      return;
    }

    // match canvas to video resolution
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // capture frame
    ctx.drawImage(video, 0, 0);
    canvas.toBlob(async (blob) => {
      const formData = new FormData();
      formData.append("file", blob, "frame.jpg");

      try {
        const res = await fetch(`${API_URL}/process_frame`, {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        if (data.status === "success") {
          // update statistics
          setStats({
            people: data.person_count,
            density: data.density,
            speed: data.speed,
            timestamp: new Date().toLocaleTimeString(),
          });

          // clear old boxes
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // draw live video again
          ctx.drawImage(video, 0, 0);

          // draw YOLO boxes
          data.boxes?.forEach((b) => {
            const [x1, y1, x2, y2] = b.box;

            ctx.strokeStyle = "lime";
            ctx.lineWidth = 2;
            ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

            ctx.fillStyle = "lime";
            ctx.font = "16px Arial";
            ctx.fillText(`Person (${b.conf})`, x1, y1 - 5);
          });
        }
      } catch (error) {
        console.log("❌ Frame send error:", error);
      }
    }, "image/jpeg");

    setTimeout(() => requestAnimationFrame(sendFrame), 200);
  };

  return (
    <div className="camera-container">
      <h1 className="main-title">🎥 Live Crowd Monitoring</h1>

      <div className="controls">
        <button onClick={startCamera} disabled={cameraOn} className="start-btn">
          ▶️ Start Camera
        </button>
        <button onClick={stopCamera} disabled={!cameraOn} className="stop-btn">
          ⏹ Stop Camera
        </button>
      </div>

      {!backendConnected && (
        <p className="error-msg">⚠️ Backend not connected</p>
      )}

      <div className="video-container">
        <video ref={videoRef} autoPlay muted className="video-feed"></video>
        <canvas ref={canvasRef} className="overlay-canvas"></canvas>
      </div>

      <div className="stats-box">
        <h2>📊 Crowd Statistics</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <span>👥</span>
            <p>People Count</p>
            <h3>{stats.people}</h3>
          </div>

          <div className="stat-card">
            <span>📦</span>
            <p>Density</p>
            <h3>{stats.density}</h3>
          </div>

          <div className="stat-card">
            <span>⚡</span>
            <p>Speed</p>
            <h3>{stats.speed}</h3>
          </div>
        </div>

        <p className="timestamp">
          ⏰ Last Update: <b>{stats.timestamp}</b>
        </p>
      </div>
    </div>
  );
};

export default CameraFeed;
