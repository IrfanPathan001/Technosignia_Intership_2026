//CREATE AN ARRAY
let students = ["Irfan", "Rahul", "Amit", "Priya"];

console.log("Students:", students);



//ACCESS ARRAY ELEMENTS
console.log("First Student:", students[0]);
console.log("Second Student:", students[1]);



//ADD ELEMENTS
students.push("Neha");

console.log("After Push:", students);



//REMOVE LAST ELEMENT
students.pop();

console.log("After Pop:", students);



//ADD ELEMENT AT START
students.unshift("Karan");

console.log("After Unshift:", students);


//REMOVE FIRST ELEMENT
students.shift();

console.log("After Shift:", students);


//LOOP THROUGH ARRAY
console.log("\nSTUDENT LIST");

for (let student of students) {
    console.log(student);
}



//MAP METHOD
let numbers = [1, 2, 3, 4, 5];

let doubled = numbers.map(num => num * 2);

console.log("Doubled:", doubled);



//FILTER METHOD
let marks = [35, 45, 60, 80, 90];

let passed = marks.filter(mark => mark >= 40);

console.log("Passed Marks:", passed);



//REDUCE METHOD
let total = numbers.reduce(
    (sum, num) => sum + num, 0
);

console.log("Total:", total);


//SORT ARRAY
let scores = [80, 40, 100, 60, 20];

scores.sort((a, b) => a - b);

console.log("Sorted Scores:", scores);



//CREATE OBJECT
let student = {
    id: 101,
    name: "Irfan",
    course: "Java Full Stack",
    marks: 90
};

console.log("\nSTUDENT OBJECT");

console.log(student);


//ACCESS OBJECT PROPERTIES
console.log("Student ID:", student.id);
console.log("Student Name:", student.name);
console.log("Course:", student.course);



//MODIFY OBJECT PROPERTY


student.marks = 95;

console.log("Updated Marks:", student.marks);



//ADD NEW OBJECT PROPERTY


student.city = "Solapur";

console.log("Updated Student:", student);



//ARRAY OF STUDENT OBJECTS


let studentRecords = [

    {
        id: 101,
        name: "Irfan",
        marks: 90
    },

    {
        id: 102,
        name: "Rahul",
        marks: 75
    },

    {
        id: 103,
        name: "Amit",
        marks: 85
    }

];

console.log("\nSTUDENT RECORDS");

studentRecords.forEach(student => {
    console.log(student.id, student.name, student.marks);
});



//SEARCH STUDENT BY ID


let foundStudent = studentRecords.find(
    student => student.id === 102
);

console.log("Found Student:", foundStudent);


//SORT STUDENTS BY MARKS


let sortedStudents = [...studentRecords].sort(
    (a, b) => b.marks - a.marks
);

console.log("Students Sorted By Marks:");

console.log(sortedStudents);
