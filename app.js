// Global Scope
// ● Declare a variable using var outside of any function or block.
// ● Declare a variable using let outside of any function or block.
// ● Declare a variable using const outside of any function or block.
// ● Log all three variables to the console.
// ● Are they accessible globally?

var globalvar = "I am a var variable in the global scope";
let globallet = "I am a let variable in the global scope";
const globalconst = "I am a const variable in the global scope";

console.log(globalvar);
console.log(globallet);
console.log(globalconst);

// Function Scope
// ● Create a function and declare a variable using var inside the
// function.
// ● Declare a variable using let inside the function.
// ● Declare a variable using const inside the function.
// ● Try to log all three variables to the console outside the function.
// ● What do you observe?

function functionScope() {
  var funcvar = "I am a var variable in function scope";
  let funclet = "I am a let variable in function scope";
  const funcconst = "I am a const variable in function scope";
  console.log(funcvar);
  console.log(funclet);
  console.log(funcconst);
}

functionScope();

// Block Scope:
// ● Use an if statement and declare a variable using var inside the
// block.
// ● Declare a variable using let inside the block.
// ● Declare a variable using const inside the block.
// ● Try to log all three variables to the console outside the block.
// ● What do you observe?

if (true) {
  var blockvar = "I am a var variable in block scope";
  let blocklet = "I am a let variable in block scope";
  const blockconst = "I am a const variable in block scope";
}
console.log(blockvar);
console.log(blocklet);
console.log(blockconst);

// Hoisting with var:
// ● Write code where you log a var variable before it is declared.
// ● What value do you get?
console.log(hoistvar);
var hoistvar = "I am hoisted var variable";

// Hoisting with let and const:
// ● Write code where you log a let variable before it is declared.
// ● Write code where you log a const variable before it is declared.
// ● What kind of error do you get?

console.log(hoistlet);
let hoistlet = "I am hoisted let variable";

console.log(hoistconst);
const hoistconst = "I am hoisted const variable";

// Re-declaration:
// ● Try to declare the same variable name twice using var.
// ● Try to declare the same variable name twice using let.
// ● Try to declare the same variable name twice using const.
// ● What happens in each case?

var redeclareVar = "First declaration of var";
var redeclareVar = "Second declaration of var";
console.log(redeclareVar);
// let redeclareLet = "First declaration of let";
let redeclareLet = "Second declaration of let";
console.log(redeclareLet);
// const redeclareConst = "First declaration of const";
const redeclareConst = "Second declaration of const";
console.log(redeclareConst);

// Re-assignment:
// ● Declare a variable using var and assign it a value. Then reassign it a
// new value.
// ● Declare a variable using let and assign it a value. Then reassign it a
// new value.
// ● Declare a variable using const and assign it a value. Then reassign it
// a new value.
// ● What happens in each case?

var reassignvar = "initial value of var";
reassignvar = "reassined value of var";
console.log(reassignvar);

let reassignlet = "initial value of let";
reassignlet = "reassined value of let";
console.log(reassignlet);

const reassignconst = "initial value of const";
reassignconst = "reassined value of const";
console.log(reassignconst);

// Temporal Dead Zone (TDZ):
// ● Declare a let variable inside a block but try to log it before the
// declaration.
// ● Declare a const variable inside a block but try to log it before the
// declaration.
// ● What error do you get? Why?

{
  console.log(tdzlet);
  let tdzlet = "I am in TDZ";
}

{
  console.log(tdzconst);
  const tdzconst = "I am in TDZ";
}

// When to use var, let, and const:
// ● Write a piece of code to demonstrate a good use case for var.
// ● Write a piece of code to demonstrate a good use case for let.
// ● Write a piece of code to demonstrate a good use case for const.

function usecasevar() {
  for (var i = 0; i < 5; i++) {
    console.log(i);
  }
}

usecasevar();
function usecaselet() {
  for (let j = 0; j < 5; j++) {
    console.log(j);
  }
}
usecaselet();

function usecaseconst() {
  const pi = 3.14;
  console.log(pi);
}
usecaseconst();

// String Interpolation:
// ● Create variables for a person's first name and last name.
// ● Use a template literal to create a full name string and log it to the
// console.

const firstName = "mudassir";
const lastName = "khan";
const fullName = `${firstName} ${lastName}`;
console.log(fullName);

// Multi-line Strings:
// ● Use a template literal to create a multi-line string (e.g., an address) and
// log it to the console.

const address = `
  123 karachi,
  Pakistan
`;
console.log(address);

// Simple Expressions:
// ● Create variables for two numbers.
// ● Use a template literal to create a string that includes the sum of the
// numbers.
// ● Log the string to the console.

const num1 = 5;
const num2 = 10;
const sum = `${num1} + ${num2}`;
console.log(sum);

// Function Calls:
// ● Create a function that takes two numbers and returns their product.
// ● Use a template literal to call this function inside a string and log the
// result to the console.

function multiply(num1, num2) {
  return num1 * num2;
}
const product = `${multiply(num1, num2)}`;
console.log(product);
multiply(5, 10);

// Creating a Tagged Template:
// ● Write a simple tag function that takes a template string and logs it.
// ● Use this tag function with a template literal.
function tagfunction(strings) {
  console.log(strings);
}

tagfunction`hello world`;

// Formatting:
// ● Write a tag function that formats a string by making it uppercase.
// ● Use this tag function with a template literal and log the result.

function tagfunction1(strings) {
  console.log(strings);
}
tagfunction1`HELLO, WORLD`;

// Conditional Logic:
// ● Create a variable for the current hour.
// ● Use a template literal to display a different message depending on
// whether it's morning (before 12 PM) or afternoon (after 12 PM).

const currentHour = new Date().getHours();
const message = currentHour < 12 ? "Good Morning" : "Good Afternoon";
console.log(message);

// Loops within Template Literals:
// ● Create an array of items (e.g., a shopping list).
// ● Use a template literal to generate an HTML list (<ul> and <li>
// elements) from the array and log it to the console.

const items = ["apple", "banana", "orange"];
const html = `
  <ul>
    ${items.map((item) => `<li>${item}</li>`).join("")}
  </ul>
`;
console.log(html);

// Escaping Backticks:
// ● Create a string that includes a backtick character using a template
// literal.
// ● Log the string to the console.

const string = `This is a string with a backtick \``;
console.log(string);
// Nested Template Literals:
// ● Create nested template literals to build a more complex string, such as
// a nested HTML structure (e.g., a table with rows and cells).
// ● Log the result to the console.

const table = `<table>
<tr>
<td>Row 1, Cell 1</td>
<td>Row 1, Cell 2</td>
</tr>
<tr>
<td>Row 2, Cell 1</td>
<td>Row 2, Cell 2</td>
</tr>
</table>`;
console.log(table);

// Simple Condition:
// ● Create a variable age.
// ● Use the ternary operator to assign a variable canVote the value
// "Yes" if age is 18 or older, and "No" otherwise.
// ● Log canVote to the console.

const age = 18;
const canVote = age >= 18 ? "Yes" : "No";
console.log(canVote);

// Even or Odd:
// ● Create a variable number.
// ● Use the ternary operator to assign a variable evenOrOdd the value
// "Even" if number is even, and "Odd" if it's odd.
// ● Log evenOrOdd to the console.

const number = 10;
const evenOrOdd = number % 2 === 0 ? "Even" : "Odd";
console.log(evenOrOdd);

// Grade Evaluation:
// Create a variable score.
// Use the ternary operator to assign a variable grade based on the following conditions:
// ● "A" if score is 90 or above.
// ● "B" if score is 80 or above.
// ● "C" if score is 70 or above.
// ● "D" if score is 60 or above.
// ● "F" otherwise.
// Log grade to the console.

const score = 85;
const grade =
  score >= 90
    ? "A"
    : score >= 80
    ? "B"
    : score >= 70
    ? "C"
    : score >= 60
    ? "D"
    : "F";
console.log(grade);

// Login Status:
// ● Create a variable isLoggedIn.
// ● Use the ternary operator and logical operators to assign a variable
// statusMessage the value "Welcome back!" if isLoggedIn is true,
// and "Please log in" if isLoggedIn is false.
// ● Log statusMessage to the console.

const isLoggedIn = true;
const statusMessage = isLoggedIn ? "Welcome back!" : "Please log in";
console.log(statusMessage);

// Discount Eligibility:
// ● Create variables isMember and purchaseAmount.
// ● Use the ternary operator and logical operators to assign a variable
// discount the value 10% of purchaseAmount if isMember is true
// and purchaseAmount is greater than 100, and 0 otherwise.
// ● Log discount to the console.

const isMember = true;
const purchaseAmount = 200;
const discount = isMember && purchaseAmount > 100 ? 0.1 * purchaseAmount : 0;
console.log(discount);

// Determine Max Value:
// ● Create a function maxValue(a, b) that returns the larger of the two
// numbers using the ternary operator.
// ● Call the function with two numbers and log the result.

function maxvalue(a, b) {
  return a > b ? a : b;
}
console.log(maxvalue(5, 10));

// Greeting Message:
// ● Create a function greet(name) that returns a greeting message. If
// name is not provided (or is an empty string), it should return "Hello,
// guest!", otherwise, it should return "Hello, [name]!".
// ● Call the function with and without a name and log the result.

function greet(name) {
  return name ? `Hello,${name}:` : "Hello,guest!";
}
console.log(greet("mudassir"));
console.log(greet(""));

// Mapping Values:
// ● Create an array of numbers.
// ● Use the map method with a ternary operator to create a new array
// where each number is doubled if it is even and tripled if it is odd.
// ● Log the new array to the console.

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((num) => (num % 2 === 0 ? num * 2 : num * 3));
console.log(doubled);

// Filtering Values:
// ● Create an array of strings.
// ● Use the filter method with a ternary operator to create a new array
// that only includes strings with a length greater than 3.
// ● Log the new array to the console.

const strings = ["apple", "banana", "cherry", "date", "elderberry"];
const filtered = strings.filter((str) => str.length > 3);
console.log(filtered);

// Copying an Array:
// ● Create an array originalArray with some elements.
// ● Use the spread operator to create a copy of originalArray called
// copiedArray.
// ● Log both arrays to the console to verify they are the same but not the
// same reference.

const originalArray = [1, 2, 3, 4, 5];
const copiedArray = [...originalArray];
console.log(originalArray);
console.log(copiedArray);

// Merging Arrays:
// ● Create two arrays array1 and array2.
// ● Use the spread operator to create a new array mergedArray that
// combines the elements of array1 and array2.
// ● Log mergedArray to the console.

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const mergedArray = [...array1, ...array2];
console.log(mergedArray);

// Adding Elements to an Array:
// ● Create an array numbers with some elements.
// ● Use the spread operator to add a new element at the beginning and at
// the end of the numbers array.
// ● Log the updated array to the console.

const numbers1 = [1, 2, 3];
const updatedNumbers = [0, ...numbers1, 4];
console.log(updatedNumbers);

// Copying an Object:
// ● Create an object originalObject with some key-value pairs.
// ● Use the spread operator to create a copy of originalObject called
// copiedObject.
// ● Log both objects to the console to verify they are the same but not the
// same reference.

const originalObject = { a: 1, b: 2, c: 3 };
const copiedObject = { ...originalObject };
console.log(originalObject);
console.log(copiedObject);

// Merging Objects:
// ● Create two objects object1 and object2 with some overlapping
// keys.
// ● Use the spread operator to create a new object mergedObject that
// combines the properties of object1 and object2.
// ● Log mergedObject to the console and note which values are
// retained for the overlapping keys.

const object1 = { a: 1, b: 2 };
const object2 = { b: 3, c: 4 };
const mergedObject = { ...object1, ...object2 };
console.log(mergedObject);

// Updating Object Properties:
// ● Create an object user with properties name, age, and email.
// ● Use the spread operator to create a new object updatedUser that
// updates the email property and adds a new address property.
// ● Log the updatedUser object to the console.

const user = { name: "mudassir", age: 24, email: "mudassirali@gmail.com" };
const updatedUser = {
  ...user,
  email: "mudassirkhan00@gmail.com",
  address: "123 karachi pakistan",
};
console.log(updatedUser);

// Passing Array Elements as Arguments:
// ● Create a function sum(a, b, c) that returns the sum of three
// numbers.
// ● Create an array numbers with three elements.
// ● Use the spread operator to pass the elements of numbers as
// arguments to the sum function.
// ● Log the result to the console.

function sum(a, b, c) {
  return a + b + c;
}
const numbers2 = [1, 2, 3];
const result = sum(...numbers2);
console.log(result);

// Combining Multiple Arrays:
// ● Create a function combineArrays that takes any number of arrays
// as arguments and returns a single array containing all elements.
// ● Use the spread operator inside the function to combine the arrays.
// ● Call the function with multiple arrays and log the result.

function combineArrays(...arrays) {
  return [...arrays];
}
const array3 = [1, 2, 3];
const array4 = [4, 5, 6];
const combinedArray = combineArrays(array3, array4);
console.log(combinedArray);

// Rest Parameter with Spread Operator:
// ● Create a function multiply that takes a number and any number of
// additional arguments.
// ● Use the rest parameter to gather the additional arguments into an
// array and multiply each by the first argument.
// ● Return an array of the results.
// ● Call the function with appropriate arguments and log the result.

function multiply(num, ...args) {
  return args.map((arg) => num * arg);
}
const result1 = multiply(5, 2, 3, 4);
console.log(result1);

// Spread Operator with Nested Structures:
// ● Create a nested array nestedArray and use the spread operator to
// create a shallow copy.
// ● Modify the inner arrays in the copied array.
// ● Log both the original and copied arrays to observe the effect of
// shallow copying.

const nestedArray = [
  [1, 2],
  [3, 4],
];
const shallowCopy = [...nestedArray];
nestedArray[0][0] = 5;
console.log(nestedArray);
console.log(shallowCopy);

// Sum Function:
// ● Create a function sum that uses the rest operator to take any number
// of arguments.
// ● The function should return the sum of all its arguments.
// ● Call the function with different numbers of arguments and log the
// results.

function sum(...args) {
  return args.reduce((acc, num) => acc + num, 0);
}
const result2 = sum(1, 2, 3, 4, 5);
console.log(result2);

// Average Function:
// ● Create a function average that uses the rest operator to take any
// number of arguments.
// ● The function should return the average of all its arguments.
// ● Call the function with different numbers of arguments and log the
// results.

function average(...args) {
  return args.reduce((acc, num) => acc + num, 0) / args.length;
}
const result3 = average(1, 2, 3, 4, 5);
console.log(result3);

// First and Rest:
// ● Create an array numbers with at least 5 elements.
// ● Use array destructuring with the rest operator to assign the first
// element to a variable first and the remaining elements to a variable
// rest.
// ● Log first and rest to the console.

const numbers3 = [1, 2, 3, 4, 5];
const [first, ...rest] = numbers3;
console.log(first);
console.log(rest);

// Skip and Rest:
// ● Create an array colors with at least 5 elements.
// ● Use array destructuring with the rest operator to skip the first two
// elements and assign the remaining elements to a variable
// remainingColors.
// ● Log remainingColors to the console.

const colors = ["red", "green", "blue", "yellow", "orange"];
const [, , ...remainingColors] = colors;
console.log(remainingColors);

// Basic Destructuring:
// ● Create an object person with properties name, age, email, and
// address.
// ● Use object destructuring with the rest operator to assign name and
// email to individual variables, and the remaining properties to a
// variable rest.
// ● Log the variables to the console.

const person = {
  name: "mudassir",
  age: 24,
  email: "mudassirali@gmail.com",
  address: "123 karachi pakistan",
};
const { name, email, ...rest1 } = person;
console.log(name);
console.log(email);
console.log(rest1);

// Nested Destructuring:
// ● Create an object student with properties id, name, grades, and
// info (where info is another object with properties age and major).
// ● Use nested destructuring with the rest operator to extract id, name,
// and major to individual variables, and the remaining properties to a
// variable rest.
// ● Log the variables to the console.

const student = {
  id: 1,
  name1: "mudassir",
  grades: [80, 85, 90],
  info: {
    age: 24,
    major: "Computer Science",
  },
};
const {
  id,
  name1,
  info: { major },
  ...rest2
} = student;
console.log(id);
console.log(name);
console.log(major);
console.log(rest2);

// Filter Even Numbers:
// ● Create a function filterEven that uses the rest operator to take any
// number of arguments.
// ● The function should return a new array containing only the even
// numbers.
// ● Call the function with different numbers of arguments and log the
// results.

function filterEven(...args) {
  return args.filter((num) => num % 2 === 0);
}
const result4 = filterEven(1, 2, 3, 4, 5);
console.log(result4);

// Combine and Sort Arrays:
// ● Create a function combineAndSort that uses the rest operator to
// take any number of arrays.
// ● The function should combine all the arrays into one and return the
// sorted result.
// ● Call the function with different arrays and log the results.

function combineAndSort(...arrays) {
  return arrays.flat().sort();
}
const result5 = combineAndSort([1, 2, 3], [4, 5, 6], [7, 8, 9]);
console.log(result5);

// Basic Destructuring:
// ● Create an array fruits with the elements "apple", "banana", and
// "cherry".
// ● Use destructuring to assign the first element to a variable
// firstFruit, the second to secondFruit, and the third to
// thirdFruit.
// ● Log the variables to the console.

const fruits = ["apple", "banana", "cherry"];
const [firstFruit, secondFruit, thirdFruit] = fruits;
console.log(firstFruit);
console.log(secondFruit);
console.log(thirdFruit);

// Skipping Elements:
// ● Create an array colors with the elements "red", "green", "blue",
// "yellow".
// ● Use destructuring to assign the first element to primaryColor and
// the third element to tertiaryColor.
// ● Log the variables to the console.

const colors1 = ["red", "green", "blue", "yellow"];
const [primaryColor, , tertiaryColor] = colors1;
console.log(primaryColor);
console.log(tertiaryColor);

// Rest Operator:
// ● Create an array numbers with the elements 1 through 5.
// ● Use destructuring to assign the first element to firstNumber and
// the rest of the elements to remainingNumbers.
// ● Log the variables to the console.

const num = [1, 2, 3, 4, 5];
const [firstNumber, ...remainingNumbers] = num;
console.log(firstNumber);
console.log(remainingNumbers);

// Basic Destructuring:
// ● Create an object person with properties name, age, and city.
// ● Use destructuring to assign the properties to variables name, age,
// and city.
// ● Log the variables to the console.

const person1 = {
  name2: "mudassir",
  age1: 24,
  city: "karachi",
};
const { name2, age1, city } = person1;
console.log(name2);
console.log(age1);
console.log(city);

// Renaming Variables:
// ● Create an object car with properties make, model, and year.
// ● Use destructuring to assign the properties to variables carMake,
// carModel, and carYear.
// ● Log the variables to the console.

const car1 = {
  make: "Toyota",
  model: "Camry",
  year: 2022,
};
const { make: carMake, model: carModel, year: carYear } = car1;
console.log(carMake);
console.log(carModel);
console.log(carYear);

// Default Values:
// ● Create an object settings with properties theme and language.
// ● Use destructuring to assign the properties to variables theme and
// language, and provide a default value of "English" for language.
// ● Log the variables to the console.

const settings = {
  theme: "dark",
  language: "English",
};
const { theme, language = "English" } = settings;
console.log(theme);
console.log(language);

// Array of Arrays:
// ● Create an array nestedArray with the elements [1, 2], [3, 4],
// and [5, 6].
// ● Use nested destructuring to assign the first elements of each
// sub-array to variables a, b, and c.
// ● Log the variables to the console.

const nestedArray = [
  [1, 2],
  [3, 4],
  [5, 6],
];
const [[a], [b], [c]] = nestedArray;
console.log(a);
console.log(b);
console.log(c);

// Object within an Object:
// ● Create an object profile with properties username, details
// (which is another object with properties email and address).
// ● Use nested destructuring to assign username, email, and address
// to variables.
// ● Log the variables to the console.

const profile = {
  username: "mudassir",
  details: {
    email1: "mudassirkhan00@gmail",
    address1: "karachi pakistan",
  },
};
const {
  username,
  details: { email1, address1 },
} = profile;
console.log(username);
console.log(email1);
console.log(address1);

// Mix of Arrays and Objects:
// ● Create an object data with properties id, info (which is an array
// with elements {name: "Alice"} and {age: 25}).
// ● Use nested destructuring to assign id, name, and age to variables.
// ● Log the variables to the console.

const data = {
  id: 1,
  info: [{ name3: "mudassir" }, { age2: 25 }],
};
const {
  id1,
  info: [{ name3 }, { age2 }],
} = data;
console.log(id1);
console.log(name3);
console.log(age2);

// Array Parameters:
// ● Create a function printCoordinates that takes an array [x, y]
// as a parameter.
// ● Use destructuring in the function parameter to extract x and y.
// ● Log x and y inside the function.
// ● Call the function with different coordinates.

function printCoordinates([x, y]) {
  console.log(x);
  console.log(y);
}
printCoordinates([1, 2]);
printCoordinates([3, 4]);

// Object Parameters:
// ● Create a function displayUser that takes an object {name, age}
// as a parameter.
// ● Use destructuring in the function parameter to extract name and age.
// ● Log name and age inside the function.
// ● Call the function with different user objects.

function displayUser({ name, age }) {
  console.log(name);
  console.log(age);
}
displayUser({ name: "mudassir", age: 24 });

// List Property Names:
// ● Create an object book with properties title, author, and year.
// ● Use Object.keys() to get an array of the property names of the
// book object.
// ● Log the array to the console.

const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925,
};
const propertyNames = Object.keys(book);
console.log(propertyNames);

// Count Properties:
// ● Create an object student with properties name, age, grade, and
// school.
// ● Use Object.keys() to get an array of the property names and
// determine the number of properties in the student object.
// ● Log the number of properties to the console.

const student1 = {
  name: "mudassir",
  age: 24,
  grade: "A",
  school: "university",
};
const propertyCount = Object.keys(student1).length;
console.log(propertyCount);

// Iterate Over Keys:
// Create an object product with properties name, price, and category.
// Use Object.keys() to get an array of the property names and iterate
// over this array to log each property name and its corresponding value.

const products = {
  name: "Laptop",
  price: 1000,
  category: "Electronics",
};
const keys = Object.keys(products);
for (const key of keys) {
  console.log(`${key}: ${product[key]}`);
}

// List Property Values:
// ● Create an object movie with properties title, director, year,
// and genre.
// ● Use Object.values() to get an array of the property values of the
// movie object.
// ● Log the array to the console.

const movie = {
  title: "The Shawshank Redemption",
  director: "Frank Darabont",
  year: 1994,
  genre: "Drama",
};
const values = Object.values(movie);
console.log(values);

// Sum Values:
// ● Create an object scores with properties math, science, and
// english, each with numeric values.
// ● Use Object.values() to get an array of the property values and
// calculate the total sum of the values.
// ● Log the sum to the console.

const scores = {
  math: 80,
  science: 90,
  english: 85,
};
const values1 = Object.values(scores);
const sum = values1.reduce((acc, num) => acc + num, 0);
console.log(sum);

// Iterate Over Values:
// ● Create an object user with properties username, email, and
// location.
// ● Use Object.values() to get an array of the property values and
// iterate over this array to log each value.

const users = {
  username: "mudassir",
  email: "mudassirkhan00@gmail.com",
  location: "Karachi",
};
const values2 = Object.values(users);
for (const value of values2) {
  console.log(value);
}

// List Entries:
// ● Create an object car with properties make, model, and year.
// ● Use Object.entries() to get an array of the key-value pairs of the
// car object.
// ● Log the array to the console.

const cars = {
  make: "Toyota",
  model: "Camry",
  year: 2022,
};
const entries = Object.entries(cars);
console.log(entries);

// Convert Object to Array:
// ● Create an object person with properties firstName, lastName,
// and age.
// ● Use Object.entries() to convert the person object into an array
// of key-value pairs.
// ● Log the array to the console.

const person2 = {
  firstName: "mudassir",
  lastName: "khan",
  age: 24,
};
const entries1 = Object.entries(person2);
console.log(entries1);

// Iterate Over Entries:
// ● Create an object settings with properties theme,
// notifications, and privacy.
// ● Use Object.entries() to get an array of the key-value pairs and
// iterate over this array to log each key and value.

const setting = {
  theme: "dark",
  notifications: true,
  privacy: "private",
};
const entries2 = Object.entries(setting);
for (const [key, value] of entries2) {
  console.log(`${key}: ${value}`);
}

// Filter Keys:
// ● Create an object inventory with properties apples, bananas,
// oranges, and grapes, each with numeric values.
// ● Use Object.keys() and filter() to get an array of keys where
// the value is greater than 10.
// ● Log the array to the console.

const inventory = {
  apples: 20,
  bananas: 15,
  oranges: 10,
  grapes: 5,
};
const keys1 = Object.keys(inventory).filter((key) => inventory[key] > 10);
console.log(keys1);

// Transform Values:
// ● Create an object temperatures with properties morning,
// afternoon, and evening, each with numeric values.
// ● Use Object.entries() to get an array of key-value pairs, then use
// map() to convert the temperatures from Celsius to Fahrenheit.
// ● Convert the transformed array back to an object.
// ● Log the new object to the console.

const temperatures = {
  morning: 25,
  afternoon: 30,
  evening: 28,
};
const entries3 = Object.entries(temperatures);
const transformed = entries3.map(([key, value]) => ({
  [key]: (value * 9) / 5 + 32,
}));
const newObject = Object.fromEntries(transformed);
console.log(newObject);

// Key-Value Swap:
// ● Create an object roles with properties admin, editor, and
// viewer, each with string values.
// ● Use Object.entries() to get an array of key-value pairs, then use
// map() to swap the keys and values.
// ● Convert the transformed array back to an object.
// ● Log the new object to the console.

const roles = {
  admin: "admin",
  editor: "editor",
  viewer: "viewer",
};
const entries4 = Object.entries(roles);
const transformed1 = entries4.map(([key, value]) => [value, key]);
const newObject1 = Object.fromEntries(transformed1);
console.log(newObject1);

// Filter and Map:
// ● Create an array numbers with values from 1 to 10.
// ● Write a higher-order function filterAndMap that takes an array, a
// filter function, and a map function.
// ● Use this function to filter out even numbers and then square the
// remaining numbers.
// ● Log the resulting array to the console.

const number4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function filterAndMap(arr, filterFn, mapFn) {
  const filtered = arr.filter(filterFn);
  const mapped = filtered.map(mapFn);
  return mapped;
}
const results = filterAndMap(
  number4,
  (num) => num % 2 !== 0,
  (num) => num * num
);
console.log(results);

// Sort and Reduce:
// ● Create an array words with the values "apple", "banana", "cherry",
// "date".
// ● Write a higher-order function sortAndReduce that takes an array, a
// sort function, and a reduce function.
// ● Use this function to sort the words alphabetically and then
// concatenate them into a single string.
// ● Log the resulting string to the console.

const words = ["apple", "banana", "cherry", "date"];
function sortAndReduce(arr, sortFn, reduceFn) {
  const sorted = arr.sort(sortFn);
  const reduced = sorted.reduce(reduceFn, "");
  return reduced;
}
const resul = sortAndReduce(
  words,
  (a, b) => a.localeCompare(b),
  (acc, word) => acc + word
);
console.log(resul);

// Simple Callback:
// ● Write a function greet that takes a name and a callback function.
// ● The greet function should call the callback function with a greeting
// message.
// ● Write a callback function printGreeting that logs the message to
// the console.
// ● Call the greet function with a name and the printGreeting
// callback.

function greet(name, callback) {
  callback(`Hello, ${name}!`);
}
function printGreeting(message) {
  console.log(message);
}
greet("Alice", printGreeting);
// Asynchronous Callback:
// ● Write a function fetchData that simulates fetching data from a
// server (use setTimeout to delay execution).
// ● The fetchData function should take a callback function and call it
// with the data after a delay.
// ● Write a callback function displayData that logs the data to the
// console.
// ● Call the fetchData function with the displayData callback.

function fetchData(callback) {
  setTimeout(() => {
    const data = "Fetched data";
    callback(data);
  }, 2000);
}
function displayData(data) {
  console.log(data);
}
fetchData(displayData);

// Simple Arrow Function:
// ● Convert the following function to an arrow function:
// function add(a, b) {
//  return a + b;
// }
// ● Log the result of calling the arrow function with arguments 3 and 5.

const add = (a, b) => a + b;
console.log(add(3, 5));

// Arrow Function with Array Methods:
// ● Create an array numbers with values from 1 to 5.
// ● Use the map method and an arrow function to create a new array with
// each number squared.
// ● Log the resulting array to the console.

const numbers5 = [1, 2, 3, 4, 5];
const squared = numbers5.map((num) => num * num);
console.log(squared);

// Variable Scope:
// ● Write a function outer that declares a variable x and assigns it a
// value.
// ● Inside outer, write another function inner that logs x to the console.
// ● Call the inner function from within outer.
// ● Call the outer function to see the result.

function outer() {
  let x = 10;
  function inner() {
    console.log(x);
  }
  inner();
}
outer();

// Closure:
// ● Write a function createCounter that returns another function.
// ● The returned function should increment and log a counter variable
// that is declared in createCounter.
// ● Create two counters and demonstrate that they maintain independent
// state.

function createCounter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
const counter1 = createCounter();
const counter2 = createCounter();
counter1();
counter1();
counter2();
counter2();

// Closure:
// ● Write a function createCounter that returns another function.
// ● The returned function should increment and log a counter variable
// that is declared in createCounter.
// ● Create two counters and demonstrate that they maintain independent
// state.

function createCounter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
const count1 = createCounter();
const count2 = createCounter();
count1();
count1();
count2();
count2();

// Default Parameters with Other Arguments:
// ● Write a function calculateArea that takes width and height with
// default values of 10 and 5, respectively.
// ● The function should return the area.
// ● Call the function with and without arguments and log the results.

function calculateArea(width = 10, height = 5) {
  return width * height;
}
console.log(calculateArea());
console.log(calculateArea(20, 10));

// Square Numbers:
// ● Create an array numbers with values [1, 2, 3, 4, 5].
// ● Use map to create a new array where each number is squared.
// ● Log the resulting array to the console.

const numbers6 = [1, 2, 3, 4, 5];
const squared1 = numbers6.map((num) => num * num);
console.log(squared1);

//  Convert to Uppercase:
// ● Create an array words with values ["apple", "banana",
// "cherry"].
// ● Use map to create a new array where each word is converted to
// uppercase.
// ● Log the resulting array to the console.

const words1 = ["apple", "banana", "cherry"];
const upperCase = words1.map((word) => word.toUpperCase());
console.log(upperCase);

// Filter Even Numbers:
// ● Create an array numbers with values [1, 2, 3, 4, 5, 6, 7,
// 8, 9, 10].
// ● Use filter to create a new array containing only even numbers.
// ● Log the resulting array to the console.

const numbers7 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = numbers7.filter((num) => num % 2 === 0);
console.log(evenNumbers);

// ● Create an array words with values ["apple", "banana",
// "cherry", "date"].
// ● Use filter to create a new array containing only words with more
// than 5 characters.
// ● Log the resulting array to the console.

const words2 = ["apple", "banana", "cherry", "date"];
const longWords = words2.filter((word) => word.length > 5);
console.log(longWords);

// Log Numbers:
// ● Create an array numbers with values [1, 2, 3, 4, 5].
// ● Use forEach to log each number to the console.

const numbers8 = [1, 2, 3, 4, 5];
numbers8.forEach((num) => console.log(num));

// Log Word Lengths:
// ● Create an array words with values ["apple", "banana",
// "cherry"].
// ● Use forEach to log the length of each word to the console.

const words3 = ["apple", "banana", "cherry"];
words3.forEach((word) => console.log(word.length));

// Sum of Numbers:
// ● Create an array numbers with values [1, 2, 3, 4, 5].
// ● Use reduce to calculate the sum of the numbers.
// ● Log the result to the console.

const numbers9 = [1, 2, 3, 4, 5];
const sum1 = numbers9.reduce((acc, num) => acc + num, 0);
console.log(sum1);

// Concatenate Strings:
// ● Create an array words with values ["Hello", "world",
// "this", "is", "JavaScript"].
// ● Use reduce to concatenate all the words into a single string,
// separated by spaces.
// ● Log the result to the console.

const words4 = ["Hello", "world", "this", "is", "JavaScript"];
const sentence = words4.reduce((acc, word) => acc + " " + word, "");
console.log(sentence);

// Check for Even Number:
// ● Create an array numbers with values [1, 3, 5, 7, 8].
// ● Use some to check if there is at least one even number in the array.
// ● Log the result to the console.

const numbers10 = [1, 3, 5, 7, 8];
const hasEven = numbers10.some((num) => num % 2 === 0);
console.log(hasEven);

// Check for Long Word:
// ● Create an array words with values ["apple", "banana",
// "cherry", "date"].
// ● Use some to check if there is at least one word with more than 5
// characters.
// ● Log the result to the console.

const words5 = ["apple", "banana", "cherry", "date"];
const hasLongWord = words5.some((word) => word.length > 5);
console.log(hasLongWord);

// Check All Even Numbers:
// ● Create an array numbers with values [2, 4, 6, 8, 10].
// ● Use every to check if all numbers in the array are even.
// ● Log the result to the console.

const numbers11 = [2, 4, 6, 8, 10];
const allEven = numbers11.every((num) => num % 2 === 0);
console.log(allEven);

// Check All Long Words:
// ● Create an array words with values ["elephant", "giraffe",
// "hippopotamus"].
// ● Use every to check if all words in the array have more than 5
// characters.
// ● Log the result to the console.

const words6 = ["elephant", "giraffe", "hippopotamus"];
const allLongWords = words6.every((word) => word.length > 5);
console.log(allLongWords);

// Check All Long Words:
// ● Create an array words with values ["elephant", "giraffe",
// "hippopotamus"].
// ● Use every to check if all words in the array have more than 5
// characters.
// ● Log the result to the console.

const words7 = ["elephant", "giraffe", "hippopotamus"];
const allLongWords1 = words7.every((word) => word.length > 5);
console.log(allLongWords1);

// Find Long Word:
// ● Create an array words with values ["apple", "banana",
// "cherry", "date"].
// ● Use find to get the first word with more than 5 characters.
// ● Log the result to the console.

const words8 = ["apple", "banana", "cherry", "date"];
const longWord = words8.find((word) => word.length > 5);
console.log(longWord);

// Find Index of First Even Number:
// ● Create an array numbers with values [1, 3, 5, 7, 8].
// ● Use findIndex to get the index of the first even number in the array.
// ● Log the result to the console.

const numbers12 = [1, 3, 5, 7, 8];
const firstEvenIndex = numbers12.findIndex((num) => num % 2 === 0);
console.log(firstEvenIndex);

// Find Index of Long Word:
// ● Create an array words with values ["apple", "banana",
// "cherry", "date"].
// ● Use findIndex to get the index of the first word with more than 5
// characters.
// ● Log the result to the console.

const words9 = ["apple", "banana", "cherry", "date"];
const firstLongWordIndex = words9.findIndex((word) => word.length > 5);
console.log(firstLongWordIndex);

// Simple Promise:
// ● Write a function delay that returns a promise which resolves after a
// given number of milliseconds.
// ● Use the delay function to log "Hello, world!" to the console after a
// delay of 2 seconds.

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
delay(2000).then(() => console.log("Hello, world!"));

// Promise Chain:
// ● Write a function fetchData that returns a promise which resolves
// with some data (e.g., a simple object).
// ● Chain a .then() method to the fetchData promise to log the data
// to the console.

function fetchData() {
  return new Promise((resolve) => {
    resolve({ message: "Data fetched successfully" });
  });
}
fetchData().then((data) => console.log(data));

// Error Handling:
// ● Write a function fetchUserData that returns a promise which
// resolves with user data (e.g., an object with name and age
// properties).
// ● Modify the function to reject the promise with an error message if the
// user data is missing an age property.
// ● Use a .catch() method to handle the error and log an appropriate
// message to the console.

function fetchUserData() {
  return new Promise((resolve, reject) => {
    const userData = { name: "John Doe" };
    if (!userData.age) {
      reject("User data is missing age property");
    } else {
      resolve(userData);
    }
  });
}

// Simulate Network Request:
// ● Write a function getWeather that simulates a network request to
// fetch weather data (use setTimeout).
// ● The function should return a promise that resolves with weather data
// after 1 second.
// ● Simulate an error scenario where the promise rejects with an error
// message.
// ● Use .then() and .catch() to handle both success and error
// cases, logging appropriate messages to the console.

function getWeather() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const weatherData = { temperature: 25, humidity: 50 };
      resolve(weatherData);
    }, 1000);
  });
}

getWeather()
  .then((data) => console.log(data))
  .catch((error) => console.error(error));

//   Simple async Function:
// ● Write an async function sayHello that uses await to call the
// delay function (from Task 1) and logs "Hello, world!" to the console
// after a delay of 2 seconds.

async function sayHello() {
  await delay(2000);
  console.log("Hello, world!");
}

// Fetch Data with async/await:
// ● Write an async function getUserData that uses await to call the
// fetchUserData function (from Task 2).
// ● Use a try/catch block to handle potential errors and log appropriate
// messages to the console.

async function getUserData() {
  try {
    const userData = await fetchUserData();
    console.log(userData);
  } catch (error) {
    console.error(error);
  }
}

// Fetch and Process Data:
// ● Write a function fetchUser that returns a promise which resolves
// with user data (e.g., an object with name and age properties).
// ● Write a function fetchPosts that returns a promise which resolves
// with an array of posts for a given user.
// ● Write an async function getUserAndPosts that uses await to
// fetch user data and then their posts, logging both to the console.

function fetchUser() {
  return new Promise((resolve) => {
    resolve({ name: "John Doe", age: 30 });
  });
}

async function getUserAndPosts() {
  try {
    const user = await fetchUser();
    const posts = await fetchPosts(user.id);
    console.log(user);
    console.log(posts);
  } catch (error) {
    console.error(error);
  }
}

// Error Handling in async/await:
// ● Modify the fetchUser function to reject the promise with an error if
// the user data is not found.
// ● Write an async function getUserInfo that uses await to call the
// fetchUser function and handles potential errors with a try/catch
// block, logging appropriate messages to the console.

async function getUserInfo() {
  try {
    const user = await fetchUser();
    console.log(user);
  } catch (error) {
    console.error(error);
  }
}

// Simulate API Calls:
// ● Write a function apiCall that simulates an API call and returns a
// promise which resolves with data after a random delay (use
// setTimeout and Math.random()).
// ● Write an async function getData that uses await to call apiCall
// three times in sequence, logging each result to the console.
// ● Use try/catch to handle any errors that may occur during the API
// calls.

async function getData() {
  try {
    const data1 = await apiCall();
    console.log(data1);
    const data2 = await apiCall();
    console.log(data2);
    const data3 = await apiCall();
    console.log(data3);
  } catch (error) {
    console.error(error);
  }
}

function apiCall() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: "API Response" });
    }, Math.random() * 2000);
  });
}
