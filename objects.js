// let student = {
//   name: "Ngozi Adeyemi",
//   age: 25,
//   department: "Computer Science",
//   isEnrolled: true,
// };
// console.log(student.name);
// console.log(student.age);
// console.log(student.department);
// console.log(student.isEnrolled);

// access with[""]
// console.log(student["name"]);
// console.log(student["age"]);
// console.log(student["department"]);
// console.log(student["isEnrolled"]);

// naming conventions in Js
// 1. Use camelCase or snake_case for property name(variables, function)
// 2. Use PascalCase for classnames. for Example : Person, Car, Student
// 3. Use UPPERCASE for constants, e.g MAX_VALUE, PI, API_KEY.
// 4. Avoid using special characters or spaces in names. stick to letters, numbers and underscore
// 5. Be descriptive and meaningful with your names to improve code readability

// let phone = {
//   brand: "Samsung",
//   model: "Galaxy S22",
//   price: 350000,
// };

// Add new property
// phone.color = "Phantom Black";
// console.log(phone.color);

// Update an existing property
// phone.price = 320000;
// console.log(phone.price);

// delete a property
// delete phone.model;
// console.log(phone.model);

// console.log(phone);

// object Destructuring

// Destruction is a shortcut for pulling out values from an object and storing them separate variables. Instead of writing object.kety many times.

let employee = {
  name: "Tunde Balogun",
  role: "Frontend Dev",
  salary: 450000,
  city: "Lagos",
};

const { name, role, salary, city } = employee;
const { name: fullname, role: jobRole } = employee;

console.log(name);
console.log(role);
console.log(salary);
console.log(city);
console.log(fullname);
console.log(jobRole);
