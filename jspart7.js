//this keyword
// const student = {
//     name: "pavan",
//     age:22,
//     eng:95,
//     math:97,
//     phy:99,
//     getAvg(){
//         console.log(this);
//         let avg = (this.eng + this.math + this.phy)/3;
//         console.log(`${this.name} got avg marks =${avg}`);
//     }
// }

// function getAvg(){
//     console.log(this);
// }


// TRY AND CATCH
// console.log("hello");
// console.log("hello");
// try {
//     console.log(a);
// } catch(err){
//     console.log("caught an error.. a is not defined");
//     console.log(err);
// }

// console.log("hello2");
// console.log("hello2");
// console.log("hello2");

// setTimeout
// console.log("hi there!");
// setTimeout(  () => {
//     console.log("Apna College");
// },4000);
// console.log("Wlwcome to");


// setInterval

// console.log("hi there!");
// let id = setInterval(() => {
//     console.log("Gokul Namkin");
// },2000);
// console.log(id);

// let id2 = setInterval (() =>{
// console.log("Hello World");
// },3000);
// console.log(id2);  // hai thabvna sathi clearInterval(id) hai used karch;






// Practice QS
// Write an arrow function that returns the square of a number 'n'.
// const square = (n) => n*n;
// console.log(square(3));


// QS. write a function that prints "Hello World" 5 times at intervals of 2s each.

// let id = setInterval(() => {
//     console.log("Hello World");
// },2000);

// setTimeout(() => {
//     clearInterval(id);
//     console.log("clear interval ran");
// },10000);


// JS (Part 7)
// Practice Solutions

// Qs1. Write an arrow function named arrayAverage that accepts an array of numbers
// and returns the average of those numbers.

// const arrayAverage = (arr) => {
//     let total = 0;
//     for (let number of arr) {
//         total += number;
//     }
//     return total / arr.length;
// };
// let arr = [1,2,3,4,5,6];
// console.log(arrayAverage(arr));


// Qs2. Write an arrow function named isEven() that takes a single number as argument
// and returns if it is even or not.

// let num = 4;
// const isEven = (num) => num % 2 ==0;


// Qs3. What is the output of the following code :

// const object = {
// message: 'Hello, World!',
// logMessage() {
// console.log(this.message);
// }
// };
// setTimeout(object.logMessage, 1000);

// Qs4. What is the output of the following code :
// let length = 4;
// function callback() {
// console.log(this.length);
// }
// const object = {
// length: 5,
// method(callback) {
// callback();
// },
// };
// object.method(callback, 1, 2);

