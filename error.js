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
  console.log("Error name is :" + error.name);
  // console.log("Error stack trace:" + error.stack);
} finally {
  console.log(`loading complete. Closing connection.`);
}

console.log("The program continues here.");

// Error Object Property
// Error name - Name
// Error message - What happened
// Error stack - Where

// Custom Errors
function registerStudent(name, age) {
  try {
    if (!name || name.trim() === "") {
      throw new Error("Name cannot be empty!");
    }
    if (age < 16 || age > 60) {
      throw new Error("Age must be between 16 and 60. Got: " + age);
    }
    console.log("Student registered: " + name + ", Age: " + age);
  } catch (error) {
    console.log("Registration failed: " + error.message);
  }
}
registerStudent("Bola Okafor", 22); // Student registered: Bola Okafor, Age: 22
registerStudent("", 22); // Registration failed: Name cannot be empty!
registerStudent("Kemi", 12); // Registration failed: Age must be between 16 and 60.
