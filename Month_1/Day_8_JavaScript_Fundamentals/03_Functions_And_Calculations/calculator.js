//ADDITION FUNCTION
function addition(a, b) {
    return a + b;
}

console.log("Addition:", addition(20, 10));



//SUBTRACTION FUNCTION
function subtraction(a, b) {
    return a - b;
}

console.log("Subtraction:", subtraction(20, 10));



//MULTIPLICATION FUNCTION
function multiplication(a, b) {
    return a * b;
}

console.log("Multiplication:", multiplication(20, 10));



//DIVISION FUNCTION
function division(a, b) {

    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
}

console.log("Division:", division(20, 10));
console.log("Division:", division(20, 0));


//FACTORIAL FUNCTION
function factorial(number) {

    if (!Number.isInteger(number) || number < 0) {
        return "Enter a non-negative integer";
    }

    let result = 1;

    for (let i = 1; i <= number; i++) {
        result *= i;
    }

    return result;
}

console.log("Factorial:", factorial(5));


//ARROW FUNCTION
const cube = (number) => {
    return number * number * number;
};

console.log("Cube:", cube(3));



//STUDENT AVERAGE FUNCTION
function calculateAverage(marks) {

    if (marks.length === 0) {
        return 0;
    }

    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    return total / marks.length;
}

let studentMarks = [80, 90, 85];

console.log(
    "Student Average:",
    calculateAverage(studentMarks)
);



//SIMPLE INTEREST FUNCTION
function simpleInterest(principal, rate, time) {

    return (principal * rate * time) / 100;
}

console.log(
    "Simple Interest:",
    simpleInterest(10000, 5, 2)
);
