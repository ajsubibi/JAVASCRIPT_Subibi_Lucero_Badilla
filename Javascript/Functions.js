function sayHello() {
  document.getElementById("funcOutput").innerText =
    "Hello from a function!";
}

sayHello();

function greet(name) {
  document.getElementById("paramOutput").innerText =
    "Hi " + name + "!";
}

greet("Student");

function add(a, b) {
  return a + b;
}

let result = add(7, 5);
document.getElementById("returnOutput").innerText =
  "7 + 5 = " + result;
