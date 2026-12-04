let student = ["irfan", "rahul", "aman", "nishan"];

//Display arrays
console.log("Students : " , student);

//Access arrays elements
console.log("First Student : " , student[0]);

//Add Element 
student.push("Ritika")
console.log("After Push : " , student);

//remove last
student.pop();
console.log("After Pop : " , student);

student.unshift("sohel");
console.log("after unshift" , student);

student.forEach(function(student){
    console.log(student);
    
})

console.log("Total Students :", student.length);

