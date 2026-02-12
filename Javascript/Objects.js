let person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
};

document.getElementById("objProps").innerText =
  "Name: " + person.firstName + ", Age: " + person.age;

document.getElementById("objMethod").innerText =
  "Full Name: " + person.fullName();
