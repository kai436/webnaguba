import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/records.css";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editAppt, setEditAppt] = useState(null);

  const [form, setForm] = useState({
    title: "",
    doctor: "",
    date: "",
    time: "",
    notes: "",
  });

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Token ${token}` };

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/appointments/", { headers });
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editAppt) {
        await axios.put(`http://127.0.0.1:8000/api/appointments/${editAppt.id}/`, form, { headers });
        setEditAppt(null);
      } else {
        await axios.post("http://127.0.0.1:8000/api/appointments/", form, { headers });
      }
      setForm({ title: "", doctor: "", date: "", time: "", notes: "" });
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (appt) => {
    setEditAppt(appt);
    setForm({
      title: appt.title || "",
      doctor: appt.doctor || "",
      date: appt.date || "",
      time: appt.time || "",
      notes: appt.notes || "",
    });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/appointments/${id}/`, { headers });
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div className="records-container">
      <h1>Appointments</h1>

      <form className="records-form" onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Hospital / Appointment" value={form.title} onChange={handleChange} required />
        <input type="text" name="doctor" placeholder="Doctor" value={form.doctor} onChange={handleChange} required />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />
        <input type="text" name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
        <button type="submit">{editAppt ? "Update Appointment" : "Add Appointment"}</button>
      </form>

      <div className="records-list">
        {appointments.map((appt) => (
          <div className="record-card" key={appt.id}>
            <p><strong>Title:</strong> {appt.title}</p>
            <p><strong>Doctor:</strong> {appt.doctor} | <strong>Date:</strong> {appt.date} | <strong>Time:</strong> {appt.time}</p>
            <p><strong>Notes:</strong> {appt.notes}</p>
            <div className="actions">
              <button className="edit" onClick={() => handleEdit(appt)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(appt.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Appointments;