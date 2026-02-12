let text = "Hello World!";
document.getElementById("lengthResult").innerText = text.length;

let upper = text.toUpperCase();
document.getElementById("upperResult").innerText = upper;

let part = text.slice(0, 5);
document.getElementById("sliceResult").innerText = part;

let replaced = text.replace("World", "JavaScript");
document.getElementById("replaceResult").innerText = replaced;
