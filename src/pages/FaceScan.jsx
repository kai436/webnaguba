import React, { useEffect, useRef, useState } from "react";
import "../styles/facescan.css";

export default function FaceScan() {
  const videoRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function enableCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        setError("Camera access denied or unavailable.");
        console.error(err);
      }
    }
    enableCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="face-scan-container">
      <h1>AI Face Scan</h1>
      <p>Real-time biometric analysis</p>
      {error && <div className="error-msg">{error}</div>}
      <div className="camera-frame">
        <video ref={videoRef} autoPlay playsInline />
        <div className="face-overlay" />
      </div>
      <button className="start-scan">Start AI Scan</button>
    </div>
  );
}