// We will learn about functions in javascript.
// functions are a block of code designed to perform a particular task.
// functions are executed when they are called or invoked.

function dance() {
  console.log("I am dancing");
}
dance(); // calling the function

// function declaration
function sing() {
  console.log("I am singing");
}

// function expression
const jump = function () {
  console.log("I am jumping");
};

// fat arrow function
let run = () => {
  console.log("I am running");
};
run();

// callback function
function perform(action){
  action();
}
perform(function(){
  console.log("I am performing");//this is callback function
});


// function using arguments
function info() {
  console.log(arguments[1]);
}
info("hello", "world", 123); // world

// different types of arguments
// positional arguments
function positional(a, b, c) {
  console.log(a, b, c);
}
positional(1, 2, 3); // 1 2 3

// default arguments
function defaultArgs(x = 5, y = 10) {
  console.log(x, y);
}
defaultArgs(); // 5 10
defaultArgs(20);

// spread operator in function call
function spread(a, b, c) {
  console.log(a, b, c);
}
let arr = [1, 2, 3];
spread(...arr); // 1 2 3

// function with parameters
function meow(animal) {
  console.log(`the ${animal} says meow`);
}
meow("dog"); // the dog says meow

// adding two numbers using function
function add(a, b) {
  console.log(a + b);
}
add(5, 10); // 15

// function with default parameters
function greet(name = "Guest") {
  console.log(`Hello, ${name}`);
}
greet(); // Hello, Guest
greet("Alice"); // Hello, Alice

// using rest operator in functions
// jab arguments kai sare ho tu hume utne he parameter banane padenge iss se bachne k liye hum rest operator ka use karte hai
// rest operator 3 dots hota hai ...
// it is used in function parameter.
function value(a, b, c, ...val) {
  console.log(a, b, c, val);
}
value(1, 2, 3, 4, 5); // [1, 2, 3, 4, 5]


// parameters destructured
function person({ name, age }) {
  console.log(`Name: ${name}, Age: ${age}`);
}
person({ name: "John", age: 30 }); // Name: John, Age: 30

// function with return statement
// return ka mtlb h jha se aye ho vhi daal denge.
function multiply(x, y) {
  return x * y;
}
let result = multiply(4, 5);
console.log(result); // 20

// early return
function checkEven(num) {
  if (num % 2 === 0) return true;
  return false;
}
console.log(checkEven(4)); // true
console.log(checkEven(5)); // false

// first class functions
// functions are treated as values
//It means functions can be assigned to variables, passed as arguments to other functions, and returned from other functions..

// function definition
function abcd(val) {
  val();
}

// function calling
abcd(function () {
  console.log("Function as argument");
});

// higher order functions
// Higher Order Function woh function hai jo:
// Doosre function ko argument mein le sakta hai, ya
// Ek function return kar sakta hai

// abcd ek higher order function hai kyuki ye ek function ko argument mein le raha hai
// aur ye function ko call bhi kar raha hai

// returning function from another function
function outer() {
  return function inner() {
    console.log("I am inner function");
  };
}
let ans = outer(); // ans mein inner function aa gaya
ans(); // calling inner function


// anonymous functions
// jiska koi naam na ho use anonymous function kehte hai
let anon = function () {
  console.log("I am anonymous function");
}
anon(); // I am anonymous function

// pure and impure functions
// aisa function jo ki bahar ki value ko na badle use pure function kehte hai
// jo function bahar ki value ko badal de use impure function kehte hai
let meow1 = 10;
function pure() {
  console.log(`hello pure function`);
}
pure(); // hello pure function

function impure() {
  meow1++;
}
impure();
console.log(meow1); // 11

// closures -> ek function jo return kre ek or function
// or return hua va function humesha use krega parent function ka koi variable.
function outer1() {
  let dog = "doggy";
  return function () {
    console.log(`I am a ${dog}`);
  };
}
outer1()(); // I am a doggy

// lexical scoping
// function parent() {
//   let a = 10;
//   function child() {
//     let b = 20;
//     function grandChild() {
//       let c = 30;
//       console.log(a, b, c); // 10 20 30
//     }
//   }
// }

// immediately invoked function expression(IIFE)
// function hoisting ka mtlb h ki hum function ko call kr skte hai uske declaration se pehle bhi.
(function () {
  console.log("IIFE executed");
})();

// function hoisting
hoisted(); // function hoisted
// .
// .
// .
function hoisted() {
  console.log("This function is hoisted");
}
// but if we use function expression then it will not be hoisted

// practice problems
// 1. function multiply(a, b) {
//      return a * b;
//    }
//    console.log(multiply(2, 3)); // 6
// convert this into fat arrow function
let multiply1 = (a, b) => a * b;
console.log(multiply1(2, 3)); // 6


// Q.2 use rest parameter to create a function that takes any number of arguments and returns their sum.
function score (...marks){
  // let total = 0;
  // marks.forEach(function(index){
  //   total += index;
  // });
  // console.log(total);
  let ans = marks.reduce(function(acc, val){
    return acc + val;
  },0);
  console.log(ans);
}
score(10, 20, 30, 40); // 100


// Q.3 write early return function to check age
function checkAge(age) {
  if (age < 18) return "Minor";
  return "Adult";
}
console.log(checkAge(16)); // Minor
console.log(checkAge(20)); // Adult


// function that return nothing is undefined


// Q.4 write a function that returns another function and call it
function defg (val){
val();
}
defg (function(){
  console.log("Returning another function");
});


// Q.5 Make a nested function where the inner one prints a variable from the outer one.

function parent(){
  let a = 12;
  function child(){
    console.log(a);
  }
  child();
}
parent(); // 12


// Q.6. create an array of fruits and add a new fruit to the end of the array and to the beginning of the array.

let arr10 = ["apple", "banana", "cherry", "date", "elderberry"];
arr10.push("pear");
arr10.unshift("kiwi"); 
console.log(arr10);


// Q 7. use  for loop to iterate over an array of numbers and print each number.
arr11 = [10, 15, 20, 25, 30, 35, 40];
for (let i=0 ; i<arr11.length ; i++){
  console.log(arr11[i]);
}


// Q.8 use for...in loop to iterate over the properties of an object and print each key-value pair.
let obj10 = {
  name: "Alice",
  age: 25,
  city: "New York"
};
for (let key in obj10){
  console.log(`${key}:${obj10[key]}`);
}


// Q.9 use setTimeout to print a message after a delay of 2 seconds.
setTimeout(function(){
  console.log("This message is printed after 2 seconds");
}, 2000);


// Q. 10 BMI Calculator
function bmi (weight,height){
  return weight/(height*height);
} 
console.log(Math.round(bmi(70, 1.75))); // 23
console.log(bmi(70, 1.75).toFixed(3)); // 22.857


// Q. 11 Reusable Discount Calculator
// tumne ek function bnai 
function discountcalc(Discount){
  return function(price){
    return price - (price * Discount / 100);
  }
}
let discounter = discountcalc(10); // 10% discount
// discountcalc function ek function retrun krega jo discounter mein store ho jaega
console.log(discounter(200));

let twenty = discountcalc(20); // 20% discount
console.log(twenty(200));


// Q.12 create a pure function that takes a number as input and returns its double.
function double(val){
  return val * 2;
}
console.log(double(5)); // 10


// Q.13 write a function that uses destructuring inside the parameter to extract values from an object.
function car({brand,model,year}){
  console.log(brand,model,year);

}
car({
  brand: "Toyota",
  model: "Camry",
  year: 2020
});

// difference between normal function and arrow function.
let obj = {
  name: "John",
}