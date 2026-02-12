let zoned = Temporal.Now.zonedDateTimeISO();
document.getElementById("zonedNow").innerText =
  zoned.toString();

let today = Temporal.Now.plainDateISO();
document.getElementById("plainDate").innerText =
  today.toString();

let future = today.add({ days: 7 });
document.getElementById("addDays").innerText =
  "7 days later: " + future.toString();
