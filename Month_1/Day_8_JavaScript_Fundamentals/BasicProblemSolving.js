// Q9: Basic Problem Solving

// 1. Even or Odd
let number = 15;

if (number % 2 === 0) {
    console.log(number, "is Even");
} else {
    console.log(number, "is Odd");
}

// 2. Largest of Three Numbers
let a = 10;
let b = 25;
let c = 15;

if (a >= b && a >= c) {
    console.log("Largest:", a);
} else if (b >= a && b >= c) {
    console.log("Largest:", b);
} else {
    console.log("Largest:", c);
}

// 3. Factorial
let num = 5;
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial *= i;
}

console.log("Factorial:", factorial);

// 4. Multiplication Table
let tableNumber = 5;

for (let i = 1; i <= 10; i++) {
    console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
}

// 5. Reverse a Number
let originalNumber = 12345;
let reverse = 0;

while (originalNumber > 0) {
    let digit = originalNumber % 10;
    reverse = reverse * 10 + digit;
    originalNumber = Math.floor(originalNumber / 10);
}

console.log("Reverse Number:", reverse);