let now = new Date();
document.getElementById("currentDate").innerText =
  now.toString();

let year = now.getFullYear();
let month = now.getMonth() + 1;
let day = now.getDate();
document.getElementById("dateParts").innerText =
  "Year " + year + ", Month " + month + ", Day " + day;

let setExample = new Date();
setExample.setFullYear(2025);
document.getElementById("setDate").innerText =
  "Changed Year: " + setExample.getFullYear();
