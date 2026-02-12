let a = 10;
let b = 5;
let sum = a + b;
let product = a * b;
document.getElementById("arith").innerText =
  `10 + 5 = ${sum}, 10 * 5 = ${product}`;

let x = 20;
x += 10;
document.getElementById("assign").innerText =
  `x after +=10 is ${x}`;

let s1 = "Hello";
let s2 = "World";
let full = s1 + " " + s2;
document.getElementById("str").innerText =
  `Concatenation: ${full}`;

let compResult = (a > b) + ", " + (a === b);
document.getElementById("comp").innerText =
  `10 > 5 is ${a > b}, 10 === 5 is ${a === b}`;

let logicResult = (a > 5 && b < 10) + ", " + (a < 5 || b < 10);
document.getElementById("logic").innerText =
  `AND: ${a > 5 && b < 10}, OR: ${a < 5 || b < 10}`;
