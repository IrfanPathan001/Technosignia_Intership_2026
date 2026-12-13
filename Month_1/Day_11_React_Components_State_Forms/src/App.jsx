
import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      student
    ]);
  };

  const deleteStudent = (id) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );
  };

  return (
    <div className="app">
      <h1>Student Management System</h1>

      <StudentForm onAddStudent={addStudent} />

      <StudentDetails
        students={students}
        onDeleteStudent={deleteStudent}
      />
    </div>
  );
}

export default App;
