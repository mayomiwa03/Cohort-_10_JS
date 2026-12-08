// A function is a block of reuseable code that carries out an action .

// function with param
// function add2(a, b) {
//   let c = a + b;
//   console.log(c);
// }
// add2(8, 4);
// function without params
// function add() {
//   let a = 10;
//   let b = 20;
//   let c = a + b;
//   console.log(c);
// }
// add();

// function displayName(name) {
//   console.log(`Hello ${name}`);
// }
// displayName("Esther");
// displayName("Eniola");
// displayName("Ty");
// displayName("Hatchy");
// displayName("Mon coeur");

// Class Activity

/*
DO the following 
subtraction of two numbers (params)
Division of two numbers (params)
Multiplication of two numbers (params)
Modulo of two numbers (params)
*/

// function subs(a, b) {
//   let sol = a - b;
//   console.log(sol);
// }

// function divide(x, y) {
//   let z = x / y;
//   console.log(z);
// }
// function multiple(c, d) {
//   let e = c * d;
//   console.log(e);
// }

// function modul(i, j) {
//   let h = i % j;
//   console.log(h);
// }

// subs(10, 2);
// divide(15, 5);
// multiple(3, 5);
// modul(10, 3);

// const greet = (name) => {
//   return `Welcome to KingsWord Ikorodu ${name}`;
// };

// console.log(greet("Daniel"));

// const ageChecker = (age) => {
//   if (age >= 18) {
//     return "You be Egbonnn";
//   } else {
//     return "Small pikin";
//   }
// };

// console.log(ageChecker(14));
// console.log(ageChecker(16));
// console.log(ageChecker(18));
// console.log(ageChecker(34));

// Arrow Function
// arrow function with one line
// const oneLine = (name) => `Hi!!! ${name}`;
// arrow function with one parameter
// const double = (num) => num * 2;

// console.log(oneLine("Daniel"));
// console.log(double(5));

// const grader = (score) => {
//   if (score >= 70) {
//     return "Grade A";
//   } else if (score >= 50) {
//     return "Grade C";
//   } else if (score >= 30) {
//     return "Grade E";
//   } else {
//     return "Grade F";
//   }
// };

// console.log(grader(75));
// console.log(grader(2));
// console.log(grader(43));
// console.log(grader(54));

// Global scope
let schoolFees;

const payFees = () => {
  schoolFees = 5000;
  return schoolFees;
};

console.log(payFees());
console.log(`This is school fees + ${schoolFees}`);

// Local scope
const payFees2 = () => {
  let schoolfees2 = 5000;
  return schoolfees2;
};

console.log(payFees2());
// console.log(`This is school fees + ${schoolfees2}`);

// Immediately invoked function expression
