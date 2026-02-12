let textFor = "";
for (let i = 1; i <= 5; i++) {
  textFor += "Count " + i + " ";
}
document.getElementById("forLoop").innerText = textFor;

let textWhile = "";
let j = 1;
while (j <= 5) {
  textWhile += "Step " + j + " ";
  j++;
}
document.getElementById("whileLoop").innerText = textWhile;

let textDoWhile = "";
let k = 1;
do {
  textDoWhile += "Loop " + k + " ";
  k++;
} while (k <= 5);
document.getElementById("doWhileLoop").innerText = textDoWhile;
