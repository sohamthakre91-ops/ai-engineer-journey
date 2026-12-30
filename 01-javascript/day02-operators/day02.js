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

// Test 06 - Numeric strings and powers
const joined = "10" + 5; // "105" (string)
const difference = joined - 2; // 105 - 2 = 103 (number)
const results = [
  "20" + 10,
  "20" - 10,
  "5" * 4,
  "50" / 5,
  3 ** 3, // 3 * 3 * 3 = 9 * 3 = 27
  "10" + 5 - 2
];
console.log(results);
assert.equal(joined, "105");
assert.equal(difference, 103);
assert.deepEqual(results, ["2010", 10, 20, 10, 27, 103]);
