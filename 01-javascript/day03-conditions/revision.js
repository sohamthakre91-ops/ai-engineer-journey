// Else-if: first matching branch wins.
const marks = 75;
if (marks >= 90) {
    console.log("A");
} else if (marks >= 70) {
    console.log("B");
} else {
    console.log("C");
}

// Nested if and ternary
let age = 20;
const hasID = true;
if (age >= 18) {
    if (hasID) {
        console.log("Allowed");
    } else {
        console.log("ID Required");
    }
} else {
    console.log("Underage");
}
const result = age >= 18 ? "Adult" : "Minor";
console.log(result);

// Switch
const day = 2;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Invalid Day");
}

// let can be reassigned. const cannot.
age = 21;
const pi = 3.14;
// pi = 5; // Would throw a TypeError.
console.log(age, pi);

// var allows redeclaration and ignores block scope.
var student = "Soham";
var student = "Rahul";
console.log(student);

// Type conversion
console.log(Number("100") + 50);
console.log(String(100) + 50);
console.log(Boolean(1), Boolean(0), Boolean(""), Boolean("Hello"), Boolean("false"));
console.log(Number("Soham")); // NaN

// For and while
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

let count = 1;
while (count <= 5) {
    console.log(count);
    count++;
}

// Do-while runs at least once.
let n = 10;
do {
    console.log(n);
    n++;
} while (n < 5);

// Skip 3 and stop before 6.
for (let i = 1; i <= 10; i++) {
    if (i === 3) continue;
    if (i === 6) break;
    console.log(i);
}
