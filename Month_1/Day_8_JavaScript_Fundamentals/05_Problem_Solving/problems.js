//REVERSE A NUMBER
let number = 12345;
let reverse = 0;

let temp = number;

while (temp > 0) {

    let digit = temp % 10;

    reverse = reverse * 10 + digit;

    temp = Math.floor(temp / 10);
}

console.log("Reverse Number:", reverse);


//FACTORIAL OF A NUMBER
let n = 5;
let fact = 1;

for (let i = 1; i <= n; i++) {
    fact *= i;
}

console.log("Factorial:", fact);



//CHECK PRIME NUMBER
let primeNumber = 17;
let isPrime = primeNumber > 1;

for (let i = 2; i <= Math.sqrt(primeNumber); i++) {

    if (primeNumber % i === 0) {
        isPrime = false;
        break;
    }
}

if (isPrime) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}



//PALINDROME STRING
let word = "madam";

let reversedWord = word
    .split("")
    .reverse()
    .join("");

if (word === reversedWord) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}



//REVERSE A STRING
let text = "JavaScript";

let reversedText = text
    .split("")
    .reverse()
    .join("");

console.log("Reversed String:", reversedText);



//FIND LARGEST NUMBER


let values = [10, 50, 30, 90, 20];

let largest = values[0];

for (let value of values) {

    if (value > largest) {
        largest = value;
    }
}

console.log("Largest Number:", largest);


