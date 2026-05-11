import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CountUp from "react-countup"; 
import { FaPrescriptionBottleAlt, FaUserMd, FaHeartbeat } from "react-icons/fa";
import "../styles/dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ meds: 0, appointments: 0, records: 0 });
  const [loading, setLoading] = useState(true);
  const username = localStorage.getItem("username") || "Guest";

  const SafeCountUp = CountUp?.CountUp || CountUp || (({ end }) => <span>{end}</span>);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { setLoading(false); return; }

    const headers = { Authorization: `Token ${token}` };

    const fetchData = async () => {
      try {
        const [recordsRes, apptRes, medsRes] = await Promise.allSettled([
          axios.get("http://127.0.0.1:8000/api/records/", { headers }),
          axios.get("http://127.0.0.1:8000/api/appointments/", { headers }),
          axios.get("http://127.0.0.1:8000/api/medications/", { headers }),
        ]);

        setCounts({
          records: recordsRes.status === "fulfilled" ? (recordsRes.value.data.length || 0) : 0,
          appointments: apptRes.status === "fulfilled" ? (apptRes.value.data.length || 0) : 0,
          meds: medsRes.status === "fulfilled" ? (medsRes.value.data.length || 0) : 0,
        });
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };

    fetchData();
  }, []);

  if (loading) return <h2 className="loading-msg">Loading your health data...</h2>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome, {username}</h1>
      </header>

      <div className="stats">
        <div className="stat-box">
          <FaPrescriptionBottleAlt size={32} />
          <h3><SafeCountUp end={counts.meds} duration={1.5} /> Active Meds</h3>
        </div>
        <div className="stat-box">
          <FaUserMd size={32} />
          <h3><SafeCountUp end={counts.appointments} duration={1.5} /> Appointments</h3>
        </div>
        <div className="stat-box">
          <FaHeartbeat size={32} />
          <h3><SafeCountUp end={counts.records} duration={1.5} /> Total Records</h3>
        </div>
      </div>

      <div className="quick-actions">
        <button onClick={() => navigate("/face-scan")}>❤ Face Scan</button>
        <button onClick={() => navigate("/records")}>📋 Records</button>
        <button onClick={() => navigate("/appointments")}>👥 Appointments</button>
        <button onClick={() => navigate("/medications")}>💊 Medications</button>
        <button onClick={() => navigate("/settings")}>⚙ Settings</button>
      </div>

      <div className="health-tip">
        <h2>Today's Health Tip</h2>
        <p>Stay hydrated and exercise daily to maintain peak performance.</p>
      </div>
    </div>
  );
};

export default Dashboard;