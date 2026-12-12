
function Home({ studentName, course, qualification }) {
    return (
        <main className="home">
            <h2>Welcome to My React Application!</h2>

            <div className="student-card">
                <h3>Student Information</h3>

                <p><strong>Name:</strong> {studentName}</p>
                <p><strong>Course:</strong> {course}</p>
                <p><strong>Qualification:</strong> {qualification}</p>
            </div>

            <h3>What I Am Learning</h3>

            <ul>
                <li>React Components</li>
                <li>JSX</li>
                <li>Functional Components</li>
                <li>Props</li>
                <li>Vite</li>
            </ul>
        </main>
    );
}

export default Home;
