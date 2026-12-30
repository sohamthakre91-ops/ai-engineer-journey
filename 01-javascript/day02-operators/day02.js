// Test 05 - Arithmetic operators
const assert = require("node:assert/strict");
const answers = [
  20 - 5,
  5 * 4,
  20 / 4,
  10 % 4, // 10 = 4 * 2 + 2
  15 % 5, // No remainder
  2 ** 4  // 2 * 2 * 2 * 2
];
console.log(answers);
assert.deepEqual(answers, [15, 20, 5, 2, 0, 16]);
