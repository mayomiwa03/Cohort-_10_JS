// Error Handling

// 3 common type of errors
// SyntaxError - You made a typo or forgot something like a bracket
// ReferenceError - you used a variable that does not exist
// TypeError - You used a value in the wrong way

try {
  // Code that might fail goes here
  let results = 10 / 0;
  console.log(results);
  undefinedFunction(); //This will cause error
  console.log("This line will not run");
} catch (error) {
  console.log("An error occured:" + error.message);
}

console.log("The program continues here.");
