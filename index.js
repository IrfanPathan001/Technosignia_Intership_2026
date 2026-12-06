let students = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Amit", marks: 35 },
    { id: 3, name: "Priya", marks: 92 },
    { id: 4, name: "Sneha", marks: 45 }
];

// DOM Selection
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");
const statistics = document.getElementById("statistics");



const displayStudents = (data) => {

    studentList.innerHTML = "";

    if (data.length === 0) {
        studentList.textContent = "No students found.";
        return;
    }

    // forEach and Destructuring
    data.forEach(({ id, name, marks }) => {

        const studentDiv = document.createElement("div");
        studentDiv.className = "student";

        const info = document.createElement("span");
        info.textContent =
            `${name} | Marks: ${marks} | ${marks >= 40 ? "PASS" : "FAIL"}`;

        info.className = marks >= 40 ? "pass" : "fail";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteStudent(id);
        });

        studentDiv.append(info, deleteButton);
        studentList.appendChild(studentDiv);
    });

    displayStatistics();
};



studentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const marks = Number(document.getElementById("marks").value);

    if (!name || !Number.isFinite(marks) || marks < 0 || marks > 100) {
        alert("Please enter valid student details.");
        return;
    }

    // Spread Operator
    const newStudent = {
        id: Date.now(),
        name,
        marks
    };

    students = [...students, newStudent];

    studentForm.reset();

    displayStudents(students);
});



const deleteStudent = (id) => {

    students = students.filter(student => student.id !== id);

    displayStudents(students);
};



searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});

// Passed Students
document.getElementById("passBtn").addEventListener("click", () => {

    const passed = students.filter(student => student.marks >= 40);

    displayStudents(passed);
});

// Failed Students
document.getElementById("failBtn").addEventListener("click", () => {

    const failed = students.filter(student => student.marks < 40);

    displayStudents(failed);
});

// All Students
document.getElementById("allBtn").addEventListener("click", () => {

    searchInput.value = "";

    displayStudents(students);
});



const displayStatistics = () => {

    // Map Method
    const studentNames = students.map(student => student.name);

    // Reduce Method
    const totalMarks = students.reduce(
        (total, student) => total + student.marks, 0
    );

    const average = students.length
        ? (totalMarks / students.length).toFixed(2)
        : 0;

    const passedCount = students.filter(
        student => student.marks >= 40
    ).length;

    statistics.textContent =
        `Total Students: ${students.length} | ` +
        `Average Marks: ${average} | ` +
        `Passed: ${passedCount} | ` +
        `Student Names: ${studentNames.join(", ")}`;
};



const calculateTotal = (...marks) => {

    return marks.reduce((total, mark) => total + mark, 0);
};

console.log("Total Marks:", calculateTotal(80, 90, 70));


const checkResult = (marks) => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (marks >= 40) {
                resolve("Student Passed!");
            } else {
                reject("Student Failed!");
            }

        }, 1000);
    });
};

checkResult(85)
    .then(message => console.log(message))
    .catch(error => console.log(error));

const fetchGitHubUser = async () => {

    const apiResult = document.getElementById("apiResult");

    apiResult.textContent = "Loading user data...";

    try {

        const response = await fetch(
            "https://api.github.com/users/octocat"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch data");
        }

        const data = await response.json();

        apiResult.textContent =
            `GitHub Username: ${data.login} | ` +
            `Public Repositories: ${data.public_repos}`;

    } catch (error) {

        apiResult.textContent = error.message;
    }
};


document.getElementById("apiBtn").addEventListener(
    "click", fetchGitHubUser
);



displayStudents(students);
