let globalVar = "I am global";
function checkGlobal() {
  document.getElementById("globalScope").innerText = globalVar;
}

checkGlobal();

function localFunction() {
  let localVar = "I am local";
  document.getElementById("localScope").innerText = localVar;
}

localFunction();

{
  let blockVar = "I am block scoped";
  document.getElementById("blockScope").innerText = blockVar;
}
