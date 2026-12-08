// Assignment #1

let age = 19;

if (age < 12) {
  console.log("Your ticket price is ₦1,000");
} else if (age >= 12 && age < 18) {
  console.log("Your ticket price is ₦1,500");
} else {
  console.log("Your ticket price is ₦2,000");
}

// Assignment #2

let temperature = 20;

if (temperature < 20) {
  console.log("It's cold");
} else if (temperature >= 20 && temperature < 31) {
  console.log("The weather is warm");
} else {
  console.log("It's hot.");
}

// Assignment #3

let orderAmount = 15000;

if (orderAmount >= 50000) {
  console.log("Nevermind, we got your delivery covered!");
} else if (orderAmount >= 20000 && orderAmount < 50000) {
  console.log("Your delivery costs ₦1,000 only");
} else {
  console.log("Your delivery costs ₦2,000 only");
}

// Assignment #4

let employeeSalary = 50000;
let employeeServiceYears = 10;

if (employeeServiceYears >= 10) {
  console.log(employeeSalary * 1.2);
} else if (employeeServiceYears >= 5 && employeeServiceYears < 10) {
  console.log(employeeSalary * 1.1);
} else {
  console.log(employeeSalary);
}

// Assignment #5

let waterLevel = 20;

if (waterLevel <= 20) {
  console.log("Water level is low");
} else if (waterLevel >= 21 && waterLevel < 71) {
  console.log("Water level is moderate.");
} else {
  console.log("Water tank is almost full.");
}
