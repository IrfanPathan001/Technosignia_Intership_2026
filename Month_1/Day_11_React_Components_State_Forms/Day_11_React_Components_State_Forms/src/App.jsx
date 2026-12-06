
import React, { useState } from "react";
import "./App.css";

// Functional Component
function StudentForm() {

  // State management
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const [submittedStudent, setSubmittedStudent] = useState(null);
  const [error, setError] = useState("");

  // Event handling
  const handleChange = (event) => {
    const { name, value } = event.target;

    setStudent({
      ...student,
      [name]: value
    });

    setError("");
  };

  // Form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    // Basic validation
    if (!student.name.trim() || !student.email.trim() || !student.course) {
      setError("Please fill all fields.");
      setSubmittedStudent(null);
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(student.email)) {
      setError("Please enter a valid email address.");
      setSubmittedStudent(null);
      return;
    }

    setSubmittedStudent({ ...student });
    setError("");

    setStudent({
      name: "",
      email: "",
      course: ""
    });
  };

  return (
    <div className="container">

      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <label>Student Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={student.name}
          onChange={handleChange}
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={student.email}
          onChange={handleChange}
        />

        <label>Select Course</label>
        <select
          name="course"
          value={student.course}
          onChange={handleChange}
        >
          <option value="">Choose Course</option>
          <option value="Java Full Stack">Java Full Stack</option>
          <option value="Python Full Stack">Python Full Stack</option>
          <option value="React JS">React JS</option>
          <option value="Data Analytics">Data Analytics</option>
        </select>

        <button type="submit">Register Student</button>

      </form>

      {/* Conditional Rendering */}
      {error && <p className="error">{error}</p>}

      {submittedStudent && (
        <div className="result">
          <h2>Registration Successful!</h2>

          <p><strong>Name:</strong> {submittedStudent.name}</p>
          <p><strong>Email:</strong> {submittedStudent.email}</p>
          <p><strong>Course:</strong> {submittedStudent.course}</p>
        </div>
      )}

    </div>
  );
}

// Main component
function App() {
  return <StudentForm />;
}

export default App;
