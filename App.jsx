
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("students");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const emptyForm = {
    name: "",
    registerNo: "",
    email: "",
    phone: "",
    department: "",
    year: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.registerNo.trim()) {
      alert("Please enter student name and register number");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    const duplicate = students.some(
      (student) =>
        student.registerNo.toLowerCase() ===
          form.registerNo.trim().toLowerCase() &&
        student.id !== editId
    );

    if (duplicate) {
      alert("Register number already exists!");
      return;
    }

    const studentData = {
      ...form,
      name: form.name.trim(),
      registerNo: form.registerNo.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    if (editId !== null) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editId
            ? { ...studentData, id: editId }
            : student
        )
      );
      alert("Student updated successfully!");
    } else {
      setStudents((prev) => [
        ...prev,
        { ...studentData, id: Date.now() },
      ]);
      alert("Student registered successfully!");
    }

    setForm(emptyForm);
    setEditId(null);
  };

  const editStudent = (student) => {
    setForm({
      name: student.name,
      registerNo: student.registerNo,
      email: student.email,
      phone: student.phone,
      department: student.department,
      year: student.year,
    });
    setEditId(student.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents((prev) =>
        prev.filter((student) => student.id !== id)
      );
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.registerNo}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Student Registration and Management Portal</p>
      </header>

      <div className="stats">
        <div className="stat-card">
          <h2>{students.length}</h2>
          <p>Total Registered Students</p>
        </div>
      </div>

      <section className="form-section">
        <h2>
          {editId !== null ? "Edit Student Details" : "Student Registration"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="registerNo"
              placeholder="Register Number"
              value={form.registerNo}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="10 Digit Phone Number"
              value={form.phone}
              onChange={handleChange}
              maxLength={10}
              required
            />

            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="CSE">Computer Science (CSE)</option>
              <option value="IT">Information Technology (IT)</option>
              <option value="ECE">Electronics (ECE)</option>
              <option value="EEE">Electrical (EEE)</option>
              <option value="MECH">Mechanical</option>
              <option value="CIVIL">Civil</option>
            </select>

            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              required
            >
              <option value="">Select Year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          <div className="form-buttons">
            <button type="submit">
              {editId !== null ? "Update Student" : "Register Student"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="list-section">
        <h2>Registered Students</h2>

        <input
          className="search-box"
          type="text"
          placeholder="Search by Name or Register Number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredStudents.length === 0 ? (
          <p className="empty-message">No students found.</p>
        ) : (
          filteredStudents.map((student) => (
            <div className="student-card" key={student.id}>
              <h3>{student.name}</h3>
              <p><strong>Register Number:</strong> {student.registerNo}</p>
              <p><strong>Email:</strong> {student.email}</p>
              <p><strong>Phone:</strong> {student.phone}</p>
              <p><strong>Department:</strong> {student.department}</p>
              <p><strong>Year:</strong> {student.year}</p>

              <div className="student-actions">
                <button onClick={() => editStudent(student)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <footer>
        Student Management System | Developed using React
      </footer>
    </div>
  );
}

export default App;
