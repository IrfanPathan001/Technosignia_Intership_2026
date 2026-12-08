
import { useParams, Link } from "react-router-dom";

function StudentDetails() {
  const { id } = useParams();

  const students = [
    { id: 1, name: "Irfan Pathan", course: "Java Full Stack" },
    { id: 2, name: "Aman Shaikh", course: "React JS" },
    { id: 3, name: "Shubham kendre", course: "Python" },
    { id: 4, name: "Priya Sharma", course: "Web Development" }
  ];
  

  const student = students.find(
    (item) => item.id === Number(id)
  );

  if (!student) {
    return (
      <div className="container">
        <h1>Student Not Found</h1>
        <Link to="/students" className="btn">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="details-card">
        <h1>Student Details</h1>
        <h2>{student.name}</h2>
        <p>Student ID: {student.id}</p>
        <p>Course: {student.course}</p>

        <Link to="/students" className="btn">
          Back to Students
        </Link>
      </div>
    </div>
  );
}

export default StudentDetails;
