// Day 1 - Variables and strings

// Pehle output guess karo, phir run karke check karo.
const assert = require("node:assert/strict");

let username = "Soham";
let age = 20;
console.log(username);        // Soham
console.log(typeof username); // string
console.log(age);             // 20
console.log(typeof age);      // number

// Left se right chalo. Har step ka result agle step mein use hota hai.
let step1 = 10 + 5;
let step2 = step1 + "2";
let step3 = step2 + 3;
let step4 = step3 + 6;
console.log(step4); // 15236

// Value aur type alag cheezein hain.
let a = 50;
let b = "50";
let c = a + b;
let d = a + a;

console.log(typeof a); // number
console.log(typeof b); // string
console.log(typeof c); // string
console.log(typeof d); // number
console.log(c);        // 5050
console.log(d);        // 100

// Automatic checks
assert.deepEqual([step1, step2, step3, step4], [15, "152", "1523", "15236"]);
assert.equal(c, "5050");
assert.equal(d, 100);
