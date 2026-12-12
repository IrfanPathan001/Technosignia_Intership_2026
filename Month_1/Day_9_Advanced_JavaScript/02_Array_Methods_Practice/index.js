
const students = [
    { id: 1, name: "Irfan", marks: 85 },
    { id: 2, name: "Rahul", marks: 35 },
    { id: 3, name: "Aman", marks: 75 },
    { id: 4, name: "Sahil", marks: 90 },
    { id: 5, name: "Sameer", marks: 45 }
];

console.log("Original Students:");
console.log(students);

// 1. MAP: Get only student names
const names = students.map(student => student.name);

console.log("Student Names:");
console.log(names);

// 2. FILTER: Find students who passed
const passedStudents = students.filter(student => student.marks >= 40);

console.log("Passed Students:");
console.log(passedStudents);

// 3. FILTER: Find students who failed
const failedStudents = students.filter(student => student.marks < 40);

console.log("Failed Students:");
console.log(failedStudents);

// 4. REDUCE: Calculate total marks
const totalMarks = students.reduce(
    (total, student) => total + student.marks, 0
);

console.log("Total Marks:", totalMarks);

// 5. Calculate average
const average = totalMarks / students.length;

console.log("Average Marks:", average);

// 6. FIND: Search student by ID
const student = students.find(student => student.id === 3);

console.log("Student with ID 3:");
console.log(student);

// 7. SORT: Sort by marks
const sortedStudents = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.log("Students sorted by highest marks:");
console.log(sortedStudents);

// 8. DESTRUCTURING
const { name, marks } = students[0];

console.log("Student Name:", name);
console.log("Student Marks:", marks);

// 9. REST OPERATOR
const calculateTotal = (...numbers) => {
    return numbers.reduce((total, number) => total + number, 0);
};

console.log("Rest Operator:", calculateTotal(10, 20, 30, 40));

// 10. SPREAD OPERATOR
const newStudents = [...students, {
    id: 6,
    name: "Karan",
    marks: 80
}];

console.log("New Student List:");
console.log(newStudents);
