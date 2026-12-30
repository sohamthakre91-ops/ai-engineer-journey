const studentName = "Soham";
const marks = 85;

let grade;
if (marks >= 90) {
    grade = "A+";
} else if (marks >= 80) {
    grade = "A";
} else if (marks >= 70) {
    grade = "B";
} else if (marks >= 40) {
    grade = "C";
} else {
    grade = "Fail";
}

const result = marks >= 40 ? "Pass" : "Fail";
console.log(studentName);
console.log(marks);
console.log(grade);
console.log(result);
