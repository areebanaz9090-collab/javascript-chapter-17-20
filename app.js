document.writeln(`<h2>Chapter 17 to 20 Assignment</h2><br>`);

// Problem 1
document.writeln(`<h2>Problem 1</h2><br>`);
let firstProb = [[], [], []];
document.writeln(firstProb + "<br>");

// Problem 2
document.writeln(`<h2>Problem 2</h2><br>`);
firstProb = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];

for (let i = 0; i < firstProb.length; i++) {
  document.writeln(firstProb[i].join(" ") + "<br>");
}

// Problem 3
document.writeln(`<h2>Problem 3</h2><br>`);
for (let num = 1; num <= 10; num++) {   // FIXED
  document.writeln(num + "<br>");
}

// Problem 4
document.writeln(`<h2>Problem 4</h2><br>`);
let x = Number(prompt("Enter table number:"));
let y = Number(prompt("Start from:"));
let z = Number(prompt("End at:"));

for (let i = y; i <= z; i++) {
  document.writeln(`${x} x ${i} = ${x * i}<br>`);
}

// Problem 5
document.writeln(`<h2>Problem 5</h2><br>`);
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
  document.writeln(fruits[i] + "<br>");
}

document.writeln("<br>");

for (let i = 0; i < fruits.length; i++) {
  document.writeln(`Element at index ${i} is ${fruits[i]}<br>`);
}

// Problem 6
document.writeln(`<h2>Problem 6</h2><br>`);

// Counting
let counting = "";
for (let i = 1; i <= 15; i++) {
  counting += i + ", ";
}
document.writeln("Counting: " + counting + "<br>");

// Reverse
let reverse = "";
for (let i = 10; i >= 1; i--) {
  reverse += i + ", ";
}
document.writeln("Reverse: " + reverse + "<br>");

// Even
let even = "";
for (let i = 0; i <= 20; i += 2) {
  even += i + ", ";
}
document.writeln("Even: " + even + "<br>");

// Odd
let odd = "";
for (let i = 1; i < 20; i += 2) {
  odd += i + ", ";
}
document.writeln("Odd: " + odd + "<br>");

// Series
let series = "";
for (let i = 2; i <= 20; i += 2) {
  series += i + "k, ";
}
document.writeln("Series: " + series + "<br>");

// Problem 7
document.writeln(`<h2>Problem 7</h2><br>`);
let bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want?");
userInput = userInput.toLowerCase();

let found = false;

for (let i = 0; i < bakeryItems.length; i++) {
  if (bakeryItems[i] === userInput) {
    document.writeln(`${userInput} is available at index ${i}<br>`);
    found = true;
    break;
  }
}

if (!found) {
  document.writeln(`Sorry, ${userInput} is not available<br>`);
}

// Problem 8
document.writeln(`<h2>Problem 8</h2><br>`);
let arr1 = [24, 53, 78, 91, 12];

let largest = arr1[0];
for (let i = 1; i < arr1.length; i++) {
  if (arr1[i] > largest) {
    largest = arr1[i];
  }
}
document.writeln("Largest number: " + largest + "<br>");

// Problem 9
document.writeln(`<h2>Problem 9</h2><br>`);
let arr2 = [24, 53, 78, 91, 12];

let smallest = arr2[0];
for (let i = 1; i < arr2.length; i++) {
  if (arr2[i] < smallest) {
    smallest = arr2[i];
  }
}
document.writeln("Smallest number: " + smallest + "<br>");

// Problem 10
document.writeln(`<h2>Problem 10</h2><br>`);
for (let i = 5; i <= 100; i += 5) {   // FIXED (better logic)
  document.writeln(i + ", ");
}