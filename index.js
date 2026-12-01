// Q1

// let city = prompt("Enter your city name:");

// if (city.toLowerCase() === "karachi") {
//     alert("Welcome to city of lights");
// }

// Q2

// let gender = prompt("Enter your gender:");

// if (gender.toLowerCase() === "male") {
//     alert("Good Morning Sir.");
// }
// else if (gender.toLowerCase() === "female") {
//     alert("Good Morning Ma’am.");
// }
// else {
//     alert("Invalid gender.");
// }

// Q3

// let color = prompt("Enter traffic signal color:");

// if (color.toLowerCase() === "red") {
//     alert("Must Stop");
// }
// else if (color.toLowerCase() === "yellow") {
//     alert("Ready to Move");
// }
// else if (color.toLowerCase() === "green") {
//     alert("Move Now");
// }
// else {
//     alert("Invalid Color");
// }

// Q4

// let fuel = Number(prompt("Enter remaining fuel in litres:"));

// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }

// Q5

// var a = 4;

// if (++a === 5) {
//     alert("given condition for variable a is true");
// }
// var b = 82;

// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }
// var c = 12;

// if (c++ === 13) {
//     alert("condition 1 is true");
// }

// if (c === 13) {
//     alert("condition 2 is true");
// }

// if (++c < 14) {
//     alert("condition 3 is true");
// }

// if (c === 14) {
//     alert("condition 4 is true");
// }
// var materialCost = 20000;
// var laborCost = 2000;

// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }
// if (true) {
//     alert("True");
// }

// if (false) {
//     alert("False");
// }
// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// Q6

// let sub1 = Number(prompt("Enter marks of Subject 1:"));
// let sub2 = Number(prompt("Enter marks of Subject 2:"));
// let sub3 = Number(prompt("Enter marks of Subject 3:"));

// let totalMarks = 300;
// let obtainedMarks = sub1 + sub2 + sub3;

// let percentage = (obtainedMarks / totalMarks) * 100;

// let grade;
// let remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Obtained Marks: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);

// Q7

// var secretNumber = 7;

// var guess = Number(prompt("Guess the secret number (1 to 10):"));

// if (guess === secretNumber) {
//     alert("Bingo! Correct answer");
// }
// else if (guess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// }

// Q8

// var num = Number(prompt("Enter a number:"));

// if (num % 3 === 0) {
//     alert("The number is divisible by 3");
// }
// else {
//     alert("The number is not divisible by 3");
// }

// Q9

// var num = Number(prompt("Enter a number:"));

// if (num % 2 === 0) {
//     alert("The number is Even");
// }
// else {
//     alert("The number is Odd");
// }

// Q10

// var temperature = Number(prompt("Enter temperature:"));

// if (temperature > 40) {
//     alert("It is too hot outside.");
// }
// else if (temperature > 30) {
//     alert("The Weather today is Normal.");
// }
// else if (temperature > 20) {
//     alert("Today's Weather is cool.");
// }
// else if (temperature > 10) {
//     alert("OMG! Today's weather is so Cool.");
// }

// Q11

// let num1 = parseFloat(prompt("Enter first number:"));
// let num2 = parseFloat(prompt("Enter second number:"));
// let op = prompt("Enter operation (+, -, *, /, %):");

// let result;

// if (op === "+") {
//   result = num1 + num2;
// } else if (op === "-") {
//   result = num1 - num2;
// } else if (op === "*") {
//   result = num1 * num2;
// } else if (op === "/") {
//   if (num2 === 0) {
//     result = "Error: Cannot divide by zero";
//   } else {
//     result = num1 / num2;
//   }
// } else if (op === "%") {
//   if (num2 === 0) {
//     result = "Error: Cannot divide by zero";
//   } else {
//     result = num1 % num2;
//   }
// } else {
//   result = "Error: Invalid operation";
// }

// alert("Result: " + result);
// console.log("Result: " + result);