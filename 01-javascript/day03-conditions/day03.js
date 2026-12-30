// Comparison: marks ko passing marks se compare karo.
let examMarks = 25;
let passingMarks = 40;
let isPassed = examMarks >= passingMarks;
console.log(isPassed); // false
console.log(typeof isPassed); // boolean

// AND: teeno conditions true honi chahiye.
let age = 19;
let marks = 85;
let entrancePass = true;
let admission = age >= 17 && marks >= 70 && entrancePass;
console.log(admission); // true
console.log(typeof admission); // boolean

// OR: ek language bhi aati hai toh eligible hain.
let knowsPython = false;
let knowsJS = true;
let eligible = knowsPython || knowsJS;
console.log(eligible); // true

// NOT: boolean ko ulta karta hai.
console.log(!knowsPython); // true
