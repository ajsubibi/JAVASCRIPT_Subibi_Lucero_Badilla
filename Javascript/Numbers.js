let a = 10;
let b = 3;
let sum = a + b;
let diff = a - b;
let prod = a * b;
let quot = a / b;
document.getElementById("operators").innerText =
  `10 + 3 = ${sum}, 10 - 3 = ${diff}, 10 * 3 = ${prod}, 10 / 3 = ${quot}`;

let fixed = quot.toFixed(2);
let asString = a.toString();
document.getElementById("methods").innerText =
  `quot toFixed 2: ${fixed}, 10 toString: ${asString}`;

let notNumber = "apple" / 2;
let checkNaN = isNaN(notNumber);
document.getElementById("nan").innerText =
  `apple / 2 = ${notNumber}, isNaN = ${checkNaN}`;

let pInt = parseInt("15");
let pFloat = parseFloat("15.67");
document.getElementById("parse").innerText =
  `parseInt = ${pInt}, parseFloat = ${pFloat}`;
