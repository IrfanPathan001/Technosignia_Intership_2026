
let students = [
    { id: 1, name: "Irfan", email: "irfan@example.com", marks: 85 },
    { id: 2, name: "Rahul", email: "rahul@example.com", marks: 32 },
    { id: 3, name: "Aman", email: "aman@example.com", marks: 72 }
];

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const studentCount = document.getElementById("studentCount");

// Display students dynamically
const displayStudents = () => {

    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterSelect.value;

    let filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue)
    );

    if (filterValue === "passed") {
        filteredStudents = filteredStudents.filter(student => student.marks >= 40);
    } else if (filterValue === "failed") {
        filteredStudents = filteredStudents.filter(student => student.marks < 40);
    }

    studentList.innerHTML = "";

    studentCount.textContent =
        `Showing ${filteredStudents.length} student(s)`;

    if (filteredStudents.length === 0) {
        studentList.textContent = "No students found.";
        return;
    }

    filteredStudents.forEach(({ id, name, email, marks }) => {

        const card = document.createElement("div");
        card.className = "student-card";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = name;

        const emailText = document.createElement("p");
        emailText.textContent = email;

        const marksText = document.createElement("p");
        marksText.textContent = `Marks: ${marks}`;

        details.append(heading, emailText, marksText);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(id);
        });

        card.append(details, deleteButton);
        studentList.appendChild(card);
    });
};

// Form submission event
studentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const marks = Number(document.getElementById("marks").value);

    if (!name || !email || !Number.isFinite(marks) || marks < 0 || marks > 100) {
        alert("Please enter valid student details and marks between 0 and 100.");
        return;
    }

    const newStudent = {
        id: Date.now(),
        name,
        email,
        marks
    };

    students = [...students, newStudent];

    studentForm.reset();
    displayStudents();
});

// Search event
searchInput.addEventListener("input", displayStudents);

// Filter event
filterSelect.addEventListener("change", displayStudents);

// Delete student
const deleteStudent = (id) => {
    students = students.filter(student => student.id !== id);
    displayStudents();
};

// Initial display
displayStudents();
