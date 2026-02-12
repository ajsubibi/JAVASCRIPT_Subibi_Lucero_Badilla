let score = 85;
let ifText = "";
if (score > 80) {
  ifText = "Great work!";
}
document.getElementById("ifResult").innerText = ifText;

let temp = 25;
let ifElseText = "";
if (temp > 30) {
  ifElseText = "Hot day";
} else {
  ifElseText = "Cool day";
}
document.getElementById("ifElseResult").innerText = ifElseText;

let grade = 75;
let complexText = "";
if (grade >= 90) {
  complexText = "Excellent";
} else if (grade >= 75) {
  complexText = "Good";
} else {
  complexText = "Needs practice";
}
document.getElementById("complexResult").innerText = complexText;
