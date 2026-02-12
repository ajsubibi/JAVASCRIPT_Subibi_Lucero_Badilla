// Example 1 — let variables
let x = 5;
let y = 6;
let z = x + y;
document.getElementById("example1").innerText =
  `x = ${x}, y = ${y}, x + y = ${z}`;

// Example 2 — const variables
const a = 7;
const b = 8;
const c = a + b;
document.getElementById("example2").innerText =
  `a = ${a}, b = ${b}, a + b = ${c}`;

// Example 3 — reassign let
let changeMe = 10;
changeMe = 20;
document.getElementById("example3").innerText =
  `Before: 10, After: ${changeMe}`;
