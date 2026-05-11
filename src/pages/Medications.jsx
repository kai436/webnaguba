import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/medications.css";

const Medications = () => {
  const [meds, setMeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    dosage: "",
    frequency: "",
    notes: "",
  });

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Token ${token}` };

  const fetchMeds = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/medications/", { headers });
      setMeds(res.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { fetchMeds(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        // FIXED: Added trailing slash
        await axios.put(`http://127.0.0.1:8000/api/medications/${editId}/`, form, { headers });
        setEditId(null);
      } else {
        await axios.post("http://127.0.0.1:8000/api/medications/", form, { headers });
      }
      setForm({ name: "", dosage: "", frequency: "", notes: "" });
      fetchMeds();
    } catch (err) { console.error("Submit Error:", err.response?.data); }
  };

  const handleEdit = (med) => {
    setEditId(med.id);
    setForm({
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
      notes: med.notes,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this medication?")) return;
    try {
      // FIXED: Added trailing slash
      await axios.delete(`http://127.0.0.1:8000/api/medications/${id}/`, { headers });
      fetchMeds();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="records-container">
      <h1>Medications</h1>
      <form className="records-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Medication Name" value={form.name} onChange={handleChange} required />
        <input type="text" name="dosage" placeholder="Dosage" value={form.dosage} onChange={handleChange} required />
        <input type="text" name="frequency" placeholder="Frequency" value={form.frequency} onChange={handleChange} />
        <input type="text" name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
        <button type="submit" className="add-btn">{editId ? "Update Medication" : "Add Medication"}</button>
      </form>

      <div className="records-list">
        {meds.map((m) => (
          <div className="record-card" key={m.id}>
            <div className="card-content">
                <p><strong>Name:</strong> {m.name}</p>
                <p><strong>Dosage:</strong> {m.dosage} | <strong>Freq:</strong> {m.frequency}</p>
                <p><strong>Notes:</strong> {m.notes}</p>
            </div>
            <div className="actions">
              <button className="edit" onClick={() => handleEdit(m)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(m.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Medications;