import { useEffect, useState } from "react";
import {
  fetchStudents,
  addStudent,
  deleteStudent,
} from "./services/studentService";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    rollNo: "",
    name: "",
    age: "",
    branch: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    try {
      setError("");
      const data = await fetchStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await addStudent({
        rollNo: form.rollNo.trim(),
        name: form.name.trim(),
        age: Number(form.age),
        branch: form.branch.trim(),
      });
      setForm({ rollNo: "", name: "", age: "", branch: "" });
      setMessage("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <input
          name="rollNo"
          placeholder="Roll No (e.g. CSE301)"
          value={form.rollNo}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          type="number"
          min="1"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          name="branch"
          placeholder="Branch (e.g. ECE)"
          value={form.branch}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {message && <p className="status success">{message}</p>}
      {error && <p className="status error">{error}</p>}

      <h2>Students</h2>
      {loading ? (
        <p>Loading students...</p>
      ) : students.length === 0 ? (
        <p>No student records found.</p>
      ) : (
        <ul className="student-list">
          {students.map((s) => (
            <li key={s._id} className="student-item">
              <span>
                <strong>{s.rollNo}</strong> — {s.name} ({s.age}) — {s.branch}
              </span>
              <button
                className="delete-btn"
                onClick={() => handleDelete(s._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}