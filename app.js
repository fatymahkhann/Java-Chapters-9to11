//Write a program to take "city" name as a iutput from user .//
var city = prompt("Enter city name");
if(city.toLowerCase()==="karachi")
{
    alert("Welcome to " + city);
}

//Program to take gender as input from user.//
var gender = prompt("Enter your gender (male/female):");
if(gender.toLowerCase()==="female")
{
    alert("Good Afternoon Madam");
}


//Program to take input color of road traffic signal from the user.//


var signal = prompt("Enter traffic signal color (red/yellow/green):");

if (signal) {
    switch (signal.toLowerCase()) {
        case "red":
            alert("Must Stop");
        
        case "yellow":
            alert("Ready to Go");
            
        case "green":
            alert("Go");
            
        
    }
}

//Program to take input remaining fuel in car in liters from user.//
var fuel = prompt("Enter the remaining fuel in liters");
if(fuel < 0.25 ){
    alert("Please refill the fuel in your car");
}

//5 a)
var a = 4;
if(++a ===5){
    alert("true");
}

//b)
var b = 82;
if(b++ ===83){
    alert("true");
}

//c)
var c = 12;
if(c++ ===13){
    alert("true");
}
if (c === 13){
    alert("true");
}
if(++c < 14){
    alert("true");
}
if(c === 14){
    alert("true");
}

//d)
var materialcost = 20000;
var laborcost = 2000;
var totalcost = materialcost + laborcost;
if(totalcost === laborcost + materialcost){
    alert("true");
}

//e)
if(true){
    alert("True"); // only true show hoga
}
if(false){
    alert("False");   // false show nhi hota 
}

//f)
if ("car" < "cat"){
    alert("car is smaller than cat");
}




  var subject1 = +prompt("Enter marks of Subject 1");
var subject2 = +prompt("Enter marks of Subject 2");
var subject3 = +prompt("Enter marks of Subject 3");

var totalMarks = 300;
var obtainedMarks = subject1 + subject2 + subject3;
var percentage = (obtainedMarks / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h2>Marks Sheet</h2>");
document.write("Total marks : " + totalMarks + "<br>");
document.write("Marks obtained : " + obtainedMarks + "<br>");
document.write("Percentage : " + percentage.toFixed(0) + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks);


//store a secret num in a variable.//
var secretNum = 7; // 1 se 10 ke beech koi number
var userGuess = +prompt("Guess the secret number (1 to 10)");

if (userGuess === secretNum) {
    alert("Bingo! Correct answer");
} else {
    // Separate if statements instead of ||
    if (userGuess + 1 === secretNum) {
        alert("Close enough to the correct answer");
    } else if (userGuess - 1 === secretNum) {
        alert("Close enough to the correct answer");
    } else {
        alert("Wrong guess");
    }
}

//Program to check whether the given number is divisible by 3.//
var num = +prompt("Enter a number");

if (num % 3 === 0) {
    alert("Number is divisible by 3");
}

//Program that checks whether the given input is an odd or an even num.//
var number = +prompt("Enter a number");

if (number % 2 === 0) {
    alert("Even number");
} else {
    alert("Odd number");
}

//Program that takes temperature as input.//
var T = +prompt("Enter temperature");

if (T > 40) {
    alert("It is too hot outside.");
} else if (T > 30) {
    alert("The Weather today is Normal.");
} else if (T > 20) {
    alert("Today’s Weather is cool.");
} else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
}

//Program to create a calculator.//
var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");
var operation = prompt("Enter operation (+, -, *, /, %)");

var result;

if (operation === "+") {
    result = num1 + num2;
} else if (operation === "-") {
    result = num1 - num2;
} else if (operation === "*") {
    result = num1 * num2;
} else if (operation === "/") {
    result = num1 / num2;
} else if (operation === "%") {
    result = num1 % num2;
}

alert("Result: " + result);