// Arrays & Arrays Methods

// I tems are separated by comma
//  The whole array is held in []

// let students = ["Ada", "Bayo", "Chisom", "David", "Emeka"];

// console.log(students[0]);
// console.log(students[2]);
// console.log(students[4]);

// length: how many items are in the array
// console.log(students.length); //5

// Last Item using length
// console.log(students[students.length - 1]); // Emeka

// Array Methods
// methods are inbuilt functions that are used to manipulate arrays
// push()- adds an item to the end of an array
// students.push("Femi");
// console.log(students);

// pop() - removes the last item from an array
// students.pop();
// console.log(students);

// shift() - removes the first item from the array
// students.shift();
// console.log(students);

// unshift() - adds an item to the start of an array
// students.unshift("Anna");
// console.log(students);

// Higher order array methods - are array methods that takes functions as parameter
// forEach - runs a function once for every item in the array.

// let fruits = ["Mango", "Orange", "Banana", "Pawpaw"];

// print each fruit

// fruits.forEach(function (fruit) {
//   console.log(`I love ${fruit}`);
// });
// fruits.forEach((fruit) => {
//   console.log("I like " + fruit);
// });

// let arrOfNums = [1, 2, 3, 4, 5, 6];

// arrOfNums.forEach((num) => {
//   console.log(num * 3);
// });

// Map method - creates a new array by transforming items from the array.

// let doubledNums = arrOfNums.map((num) => {
//   return num * 3;
// });
// console.log(doubledNums);

// let prices = [500, 1000, 800, 3000];

// let pricesWIthVat = prices.map((price) => {
//   return price * 1.1;
// });

// console.log(prices);
// console.log(pricesWIthVat);

// Filter method - returns all the items in the array that matches the condition
// const studentScores = [22, 45, 78, 90, 34, 67, 88, 92, 35, 70];

// const passingScores = studentScores.filter((score) => {
//   return score >= 70;
// });
// const failedScores = studentScores.filter((score) => score < 70);

// console.log(passingScores);
// console.log(failedScores);

// Find Method - returns the first item in the array that matches the condition

// let students = [
//   {name: 'Amara', score: 45},
//   {name: 'Amara', score: 70},
//   {name: 'Amara', score: 90},
// ]

// const topPassingScores = studentScores.find((score) => score >= 70);
// console.log(topPassingScores);

// findindex - returns the index position of the first item that matches the condition
// let topStudentIndex = studentScores.findIndex((s) => s > 70);
// console.log(topStudentIndex);

// Class Activity

let myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

// #1
console.log(myNumbers[(0, 8)]);
// #2
myNumbers.push(55);
console.log(myNumbers);
// #3
myNumbers.shift();
console.log(myNumbers);
// #4
myNumbers.unshift(5);
console.log(myNumbers);
// #5
myNumbers.forEach((each) => {
  console.log(each * 3);
});
// #6
let mappedNum = myNumbers.map((each) => {
  return each * 2;
});

console.log(mappedNum);
// #7
const filtered = myNumbers.filter((num) => num > 25);
console.log(filtered);
// #8
const found = myNumbers.find((num) => num > 30);
console.log(found);
// #9
const foundIndex = myNumbers.findIndex((num) => num > 30);
console.log(foundIndex);
// 10
console.log(myNumbers);
console.log(myNumbers.length);
