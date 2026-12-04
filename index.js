let students = [
    {
        id:1,
        name: "Irfan",
        email: "irfanpathan2252004@gmail.com",
        marks: 87
    },

    {
        id:2,
        name:"Aman",
        email:"amanshaikh273@gmail.com",
        marks: 67
    },

    {
        id:3,
        name:"Nishan",
        email:"nishanshaikh312@gmail.com",
        marks:66
    }
]


const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

const totalStudents = document.getElementById("totalStudents");
const passedStudents = document.getElementById("passedStudents");
const averageMarks = document.getElementById("averageMarks");



const calculateAverage = (...marks) => {

    if (marks.length === 0) {
        return 0;
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);

    return (total / marks.length).toFixed(2);
};

const displayStudents = (studentList = students) => {

    studentTable.innerHTML = "";

    // map() creates a table row for every student
    const rows = studentList.map(({ id, name, email, marks }) => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const emailCell = document.createElement("td");
        const marksCell = document.createElement("td");
        const statusCell = document.createElement("td");
        const actionCell = document.createElement("td");

        nameCell.textContent = name;
        emailCell.textContent = email;
        marksCell.textContent = marks;

        const status = marks >= 40 ? "Pass" : "Fail";

        statusCell.textContent = status;
        statusCell.className = marks >= 40 ? "pass" : "fail";

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(id);
        });


        actionCell.appendChild(deleteButton);

        row.append(
            nameCell,
            emailCell,
            marksCell,
            statusCell,
            actionCell
        );

        return row;
    });

    rows.forEach(row => studentTable.appendChild(row));

    emptyMessage.style.display =
        studentList.length === 0 ? "block" : "none";
};

const updateDashboard = () => {

    // filter() finds passed students
    const passed = students.filter(
        student => student.marks >= 40
    );

    // reduce() calculates total marks
    const totalMarks = students.reduce(
        (sum, student) => sum + student.marks,
        0
    );

    totalStudents.textContent = students.length;

    passedStudents.textContent = passed.length;

    averageMarks.textContent =
        calculateAverage(...students.map(student => student.marks));
};


studentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();

    const email = document.getElementById("studentEmail").value.trim();

    const marks = Number(
        document.getElementById("studentMarks").value
    );

    if (!name || !email || marks < 0 || marks > 100) {
        alert("Please enter valid student details.");
        return;
    }

    // Destructuring and spread operator
    const newStudent = {
        id: Date.now(),
        name,
        email,
        marks
    };

    students = [...students, newStudent];

    displayStudents();
    updateDashboard();

    studentForm.reset();

    alert("Student added successfully!");
});



const searchStudents = () => {

    const searchValue = searchInput.value.toLowerCase();

    const filterValue = statusFilter.value;

    const filteredStudents = students.filter(({ name, email, marks }) => {

        const matchesSearch =
            name.toLowerCase().includes(searchValue) ||
            email.toLowerCase().includes(searchValue);

        const matchesStatus =
            filterValue === "all" ||
            (filterValue === "pass" && marks >= 40) ||
            (filterValue === "fail" && marks < 40);

        return matchesSearch && matchesStatus;
    });

    displayStudents(filteredStudents);
};

searchInput.addEventListener("input", searchStudents);

statusFilter.addEventListener("change", searchStudents);


const deleteStudent = (id) => {

    students = students.filter(
        student => student.id !== id
    );

    displayStudents();
    updateDashboard();
};


const fetchButton = document.getElementById("fetchButton");

const apiMessage = document.getElementById("apiMessage");

fetchButton.addEventListener("click", fetchStudents);

async function fetchStudents() {

    try {

        apiMessage.textContent = "Loading student data...";

        fetchButton.disabled = true;

        // Fetch API returns a Promise
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        // Convert API response into JSON
        const data = await response.json();

        // map() transforms API objects into student objects
        const apiStudents = data.map(({ id, name, email }) => ({
            id: id + 1000,
            name,
            email,
            marks: 75
        }));



        students = [...students, ...apiStudents];

        displayStudents();
        updateDashboard();

        apiMessage.textContent =
            "API students loaded successfully!";

    } catch (error) {

        apiMessage.textContent =
            "Error: " + error.message;

    } finally {

        fetchButton.disabled = false;
    }
}


displayStudents();

updateDashboard();


