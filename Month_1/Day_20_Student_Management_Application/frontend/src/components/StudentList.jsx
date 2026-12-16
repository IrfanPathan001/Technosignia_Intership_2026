
function StudentList({ students, onEditStudent, onDeleteStudent }) {

  return (
    <div className="table-card">

      <h2>Student Records</h2>

      <table className="student-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty-message">
                No students found
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>

                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEditStudent(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDeleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
}

export default StudentList;
