//Functions 
function addition(a, b){
    return a + b;
}

function subtraction( a, b){
    return a - b;
}

function multiplication(a,b){
    return a * b;
}

function division(a,b){
    if(b == 0){
        return "cannot divide by zero"
    }


    return a / b
}

console.log("Addition:", addition(20, 10));
console.log("Subtraction:", subtraction(20, 10));
console.log("Multiplication:", multiplication(20, 10));
console.log("Division:", division(20, 10));


