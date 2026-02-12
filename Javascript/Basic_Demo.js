// ================================
// 1. JAVASCRIPT SYNTAX & OUTPUT
// ================================
document.getElementById("output").innerText =
  "Hello from JavaScript! (This uses DOM output)";


// ================================
// 2. VARIABLES & OPERATORS
// ================================
let a = 5;
let b = 10;
let sum = a + b;
const pi = 3.14159;

document.getElementById("variables").innerText =
  `a = ${a}, b = ${b}, a + b = ${sum}, pi = ${pi}`;


// ================================
// 3. CONDITIONAL STATEMENTS
// ================================
let conditionResult;

if (sum > 10) {
  conditionResult = "sum is greater than 10";
} else {
  conditionResult = "sum is 10 or less";
}

document.getElementById("condition").innerText = conditionResult;


// ================================
// 4. LOOPS
// ================================
let loopText = "";

for (let i = 1; i <= 5; i++) {
  loopText += `Loop count: ${i}\n`;
}

document.getElementById("loops").innerText = loopText;


// ================================
// 5. BUTTON EVENT – DATE & TIME
// ================================
document.getElementById("showDateBtn").onclick = function () {
  document.getElementById("output").innerText =
    "Current date/time: " + new Date().toString();
};


// ================================
// 6. FUNCTIONS & USER INTERACTION
// ================================
function greetUser(name) {
  return `Hello, ${name}! Welcome to JS learning.`;
}

document.getElementById("greetBtn").onclick = function () {
  let name = prompt("Enter your name:");
  if (name) {
    document.getElementById("greeting").innerText = greetUser(name);
  } else {
    document.getElementById("greeting").innerText =
      "You didn’t enter a name.";
  }
};


// ================================
// 7. JAVASCRIPT VERSIONS NOTE
// ================================
/*
Modern JavaScript (ES6 and later) includes:
- let and const
- Template literals `text ${value}`
- Arrow functions () => {}
- Classes
- Modules
and many more improvements over older ES5 JavaScript.
*/
