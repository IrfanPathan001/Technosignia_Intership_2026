

import { useState, useEffect } from "react";

function StudentForm({ onAddStudent, editingStudent, onUpdateStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setEmail(editingStudent.email);
      setCourse(editingStudent.course);
    } else {
      setName("");
      setEmail("");
      setCourse("");
    }
  }, [editingStudent]);

  async function handleSubmit(e) {
    e.preventDefault();

    const studentData = {
      name,
      email,
      course
    };

    try {
      if (editingStudent) {
        await onUpdateStudent({
          ...studentData,
          id: editingStudent.id
        });
      } else {
        await onAddStudent(studentData);
      }

      setName("");
      setEmail("");
      setCourse("");

    } catch (error) {
      console.error("Form submission failed:", error);
    }
  }

  return (
    <div className="form-card">

      <h2>
        {editingStudent ? "Edit Student" : "Add New Student"}
      </h2>

      <form className="student-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

      </form>

    </div>
  );
}

export default StudentForm;
