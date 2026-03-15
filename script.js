console.log("JavaScript Fundamentals Part 2");

// Loop mastery

// multiplication tables using nested loops
console.log("Nested loop multiplication tables");

for (let i = 1; i <= 5; i++) {

  console.log("Table for " + i);

  for (let j = 1; j <= 10; j++) {
    console.log(i + " x " + j + " = " + (i * j));
  }

}


// multiplication table using while loop
console.log("While loop multiplication table");

let num = 6;
let i = 1;

while (i <= 10) {

  console.log(num + " x " + i + " = " + (num * i));

  i++;
}


// Array methods practice

const students = [
  {name: "Munir", score: 85},
  {name: "David", score: 55},
  {name: "Aisha", score: 92},
  {name: "Tolu", score: 70},
  {name: "Zainab", score: 45}
];

console.log("Students dataset");
console.log(students);


// filter students that passed
const passed = students.filter(function(student){
  return student.score >= 60;
});

console.log("Students that passed");
console.log(passed);


// get only the student names
const names = students.map(function(student){
  return student.name;
});

console.log("Student names");
console.log(names);


// get total score using reduce
const total = students.reduce(function(sum, student){
  return sum + student.score;
}, 0);

console.log("Total score");
console.log(total);


// sort students by score
students.sort(function(a, b){
  return b.score - a.score;
});

console.log("Sorted students by score");
console.log(students);


// check if any student failed
const hasFail = students.some(function(student){
  return student.score < 50;
});

console.log("Is there any student below 50?");
console.log(hasFail);


// check if all students passed
const allPassed = students.every(function(student){
  return student.score >= 50;
});

console.log("Did all students pass?");
console.log(allPassed);


// palindrome function

function isPalindrome(word){

  let reversed = word.split("").reverse().join("");

  if(word === reversed){
    return true;
  } else {
    return false;
  }

}

console.log("Palindrome tests");

console.log(isPalindrome("madam"));
console.log(isPalindrome("racecar"));
console.log(isPalindrome("hello"));