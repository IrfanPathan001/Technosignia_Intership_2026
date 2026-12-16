

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";

import "./App.css";

const API_URL = "http://localhost:8080/api/students";

function App() {

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // 1. Fetch students from Spring Boot
  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();
      setStudents(data);

    } catch (error) {
      console.error("Error:", error);
      alert("Unable to load students. Check backend.");
    }
  }

  // 2. Add student
  async function addStudent(newStudent) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newStudent)
      });

      if (!response.ok) {
        throw new Error("Failed to add student");
      }

      const savedStudent = await response.json();

      setStudents((prev) => [...prev, savedStudent]);

    } catch (error) {
      console.error("Error:", error);
      alert("Unable to add student");
    }
  }

  // 3. Select student for editing
  function editStudent(student) {
    setEditingStudent(student);
  }

  // 4. Update student
  async function updateStudent(updatedStudent) {
    try {
      const response = await fetch(
        `${API_URL}/${updatedStudent.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updatedStudent)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update student");
      }

      const savedStudent = await response.json();

      setStudents((prev) =>
        prev.map((student) =>
          student.id === savedStudent.id
            ? savedStudent
            : student
        )
      );

      setEditingStudent(null);

    } catch (error) {
      console.error("Error:", error);
      alert("Unable to update student");
    }
  }

  // 5. Delete student
  async function deleteStudent(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete student");
      }

      setStudents((prev) =>
        prev.filter((student) => student.id !== id)
      );

      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Unable to delete student");
    }
  }

  return (
    <div>

      <Navbar />

      <div className="container">

        <h1 className="page-title">
          Student Management Dashboard
        </h1>

        <StudentForm
          onAddStudent={addStudent}
          editingStudent={editingStudent}
          onUpdateStudent={updateStudent}
        />

        <StudentList
          students={students}
          onEditStudent={editStudent}
          onDeleteStudent={deleteStudent}
        />

      </div>

    </div>
  );
}

export default App;
