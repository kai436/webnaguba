// src/pages/Settings.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const Settings = () => {
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://127.0.0.1:8000/api/health-profile/", {
        headers: { Authorization: `Token ${token}` },
      })
      .then((res) => setProfile(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h2 style={{ color: "white", textAlign: "center" }}>Loading Profile...</h2>;

  return (
    <div className="dashboard-container">
      <h1>Profile / Settings</h1>
      <p><strong>Username:</strong> {profile.username}</p>
      <p><strong>Email:</strong> {profile.email || "Not provided"}</p>
    </div>
  );
};

export default Settings;