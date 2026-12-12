//IF ELSE: CHECK EVEN OR ODD
let number = 15;

if (number % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}



//CHECK POSITIVE, NEGATIVE OR ZERO
let value = -10;

if (value > 0) {
    console.log("Positive Number");
} else if (value < 0) {
    console.log("Negative Number");
} else {
    console.log("Zero");
}



//CHECK STUDENT GRADE
let marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else if (marks >= 40) {
    console.log("Grade D");
} else {
    console.log("Fail");
}



//SWITCH STATEMENT
let day = 3;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid Day");
}


//FOR LOOP
console.log("\nFOR LOOP");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}



//WHILE LOOP
console.log("\nWHILE LOOP");

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}



//DO WHILE LOOP
console.log("\nDO WHILE LOOP");

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);


//MULTIPLICATION TABLE
let tableNumber = 5;

console.log("\nMULTIPLICATION TABLE");

for (let i = 1; i <= 10; i++) {
    console.log(
        `${tableNumber} x ${i} = ${tableNumber * i}`
    );
}


//SUM OF FIRST 10 NUMBERS
let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("\nSum of first 10 numbers:", sum);
