import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/records.css";

const HealthRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editRecord, setEditRecord] = useState(null);

  const [form, setForm] = useState({
    age: "",
    notes: "",
    blood_pressure: "",
    heart_rate: "",
    blood_sugar: "",
    temperature: "",
  });

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Token ${token}` };

  const fetchRecords = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/records/", { headers });
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleChange = (e) => {
    const value = e.target.type === "number" ? Number(e.target.value) : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editRecord) {
        await axios.put(`http://127.0.0.1:8000/api/records/${editRecord.id}/`, form, { headers });
        setEditRecord(null);
      } else {
        await axios.post("http://127.0.0.1:8000/api/records/", form, { headers });
      }
      setForm({ age: "", notes: "", blood_pressure: "", heart_rate: "", blood_sugar: "", temperature: "" });
      fetchRecords();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (rec) => {
    setEditRecord(rec);
    setForm({
      age: rec.age || "",
      notes: rec.notes || "",
      blood_pressure: rec.blood_pressure || "",
      heart_rate: rec.heart_rate || "",
      blood_sugar: rec.blood_sugar || "",
      temperature: rec.temperature || "",
    });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/records/${id}/`, { headers });
      fetchRecords();
    } catch (err) { console.error(err); }
  };

  if (loading) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div className="records-container">
      <h1>Health Records</h1>

      <form className="records-form" onSubmit={handleSubmit}>
        <input type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange} required />
        <input type="text" name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
        <input type="text" name="blood_pressure" placeholder="Blood Pressure" value={form.blood_pressure} onChange={handleChange} />
        <input type="text" name="heart_rate" placeholder="Heart Rate" value={form.heart_rate} onChange={handleChange} />
        <input type="text" name="blood_sugar" placeholder="Blood Sugar" value={form.blood_sugar} onChange={handleChange} />
        <input type="text" name="temperature" placeholder="Temperature" value={form.temperature} onChange={handleChange} />
        <button type="submit">{editRecord ? "Update Record" : "Add Record"}</button>
      </form>

      <div className="records-list">
        {records.map((rec) => (
          <div className="record-card" key={rec.id}>
            <p><strong>Patient:</strong> {rec.patient_name}</p>
            <p><strong>Age:</strong> {rec.age} | BP: {rec.blood_pressure} | HR: {rec.heart_rate} | BS: {rec.blood_sugar} | Temp: {rec.temperature}</p>
            <p><strong>Notes:</strong> {rec.notes}</p>
            <div className="actions">
              <button className="edit" onClick={() => handleEdit(rec)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(rec.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthRecords;