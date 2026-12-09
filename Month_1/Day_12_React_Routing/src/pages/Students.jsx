
import { Link } from "react-router-dom";

function Students() {
  const students = [
    { id: 1, name: "Irfan Pathan", course: "Java Full Stack" },
    { id: 2, name: "Aman Shaikh", course: "React JS" },
    { id: 3, name: "Shubham kendre", course: "Python" },
    { id: 4, name: "Priya Sharma", course: "Web Development" },
    { id: 5, name: "Priyanka Patil", course: "Data Science" },
    {id: 6, name: "Sohel Shaikh", course: "Data Analayst"},
  ];

  return (
    <div className="container">
      <h1>Our Students</h1>
      <p className="subtitle">Student information and courses</p>

      <div className="student-grid">
        {students.map((student) => (
          <div className="student-card" key={student.id}>
            <div className="avatar">
              {student.name.charAt(0)}
            </div>

            <h3>{student.name}</h3>
            <p>{student.course}</p>

            <Link
              to={`/students/${student.id}`}
              className="btn"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;
