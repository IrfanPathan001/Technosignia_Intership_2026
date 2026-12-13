
function StudentDetails({ students = [], onDeleteStudent }) {
  return (
    <div className="details-container">
      <h2>Registered Students</h2>

      {students.length === 0 ? (
        <p className="empty">No students registered yet.</p>
      ) : (
        students.map((student, index) => (
          <div className="student-card" key={student.id}>
            <h3>Student #{index + 1}</h3>

            <p><strong>Name:</strong> {student.name}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Course:</strong> {student.course}</p>

            <button
              className="delete-btn"
              onClick={() => onDeleteStudent(student.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentDetails;
