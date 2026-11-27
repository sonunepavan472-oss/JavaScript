// function hello() {
//     console.log("hello");
    
// }
// hello();

// function adult(){
//     let age = 18;
//     if (age>= 18){
//         console.log("adult");
//     }else {
//         console.log("not adult")
//     }
// }
// adult();



// print poem

// function poem(){
// console.log(`Twinkle, Twinkle, Little Star 
// Twinkle, twinkle, little star,
// How I wonder what you are!
// Up above the world so high,
// Like a diamond in the sky.
// Twinkle, twinkle, little star,
// How I wonder what you are! `);
// }

// poem();



// practice Qs1
// create a function to roll a dice & always display the value of the dice (1 to 6)

// function rollDice(){
//     let rand = Math.floor(Math.random()*6)+1;
//     console.log(rand);

// }
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();


// functions with arguments

// function printInfo(name,age){
//     console.log(`${name}'s age is ${age}.`);

// }
// printInfo("pavan",22);
// printInfo("pavan");
// printInfo("22");

// function sum(a,b){
//     console.log(a+b);
// }
// sum(22,22);
// sum(44,22);
// sum(22,555);
// sum(48,22);
// sum(0.55,22);

// practice Qs2
// Create a function that gives us the average of 3 numbers.

// function avg(a,b,c){
//     let avg = ((a+b+c)/3);
//     console.log(avg);
// }
// avg(50,50,90);


//  QS.create a function that prints the multiplication table of a number

// function printTable(n){
//     for(let i=n; i<=n*10;i+=n){
//         console.log(i)
//     }
// }
// printTable(2);

// ##RETURN

// function isAdult(age){
//     if(age>=18){
//         return "adult";
//     }
//     else {
//         return "not adult";
//     }
//     console.log("bye bye") 
//     // (hai kadhi print honar nahi karn return nantar function stop hote)
// }
// isAdult(14);


// practiceQA
// create a function that returns the sum of numbers from 1 to n.

// function getSum(n){
//     let Sum = 0;
//     for(let i=1; i<=n; i++){
//         Sum +=i;
//     }
//     return Sum;
// }

// practiceQS
// create a function that return the concatenation of all strings in an array.
// let str = ["hi","hello","bye","!"];
// function concat(str){
//     let result = "";
//     for(let i=10; i<str.length; i++){
//         result += str[i];
//     }
//     return resilt;
// }
// concat(str);



// Q.practice on functions 
// what will be the output

// let greet = "hello"; //global scope
// function changeGreet(){
//     let greet = "namaste"; //function scope
//     console.log(greet);
//     function innerGreet(){
//         console.log(greet); //lexical scope
//     }
// }
// console.log(greet);
// changeGreet();



//  chat gpt ex. 
// var x=10;
// function demo(){
//     x=50;
// }
// demo();
// console.log(x);

// chat gpt ex.

// var a=5;
// function test(){
//     var a = 15;
//     a = 25;
//     console.log(a);
// }
// test();
// console.log(a);


// JS (Part 6)
// Practice Questions
// Qs1. Write a JavaScript function that returns array 
// elements larger than a number.

// let arr = [8,9,10,1,2,3,4,5,6,7];
// let num = 8;
// // elements larger than a number num
// function getElement(arr, num){
//     for (let i = 0; i<arr.length;i++){
//         if (arr[i] > num){
//             console.log(arr[i]);
//         }
//     }
// }
// getElement(arr,num);



// Qs2. Write a JavaScript function to extract unique characters from a string.
// Example: str = “abcdabcdefgggh”
// ans = “abcdefgh”

// let str = "abcdabcdefgggh";
// //function to get string with all unique elements
// function getUnique(str){
//     let ans = "";
//     for (let i=0; i<str.length; i++){
//         let currchat = str[i];
//         if (ans.indexOf(currchat) == -1) {
//             //if current character is not added, then add it in ans
//             //otherwise it is a duplicate.
//             ans += currchat;
//         }
//     }
//     return ans;
// }
// getUnique(str);


// Qs3. Write a JavaScript function that accepts a list of country names as input and
// returns the longest country name as output.
// Example : country = ["Australia", "Germany", "United States of America"]
// output : "United States of America"

// let country = ["Australia", "Germany", "United States of America"];
// function longestName(country) {
//     let ansIdx = 0;
//     for (let i = 0; i< country.length; i++){
//         let ansLen = country[ansIdx].length;
//         let currLen = country[i].length;
//         if (currLen > ansLen){
//             ansIdx = i;
//         }
//     }
//     return country[ansIdx];
// }
// longestName(country);


// Qs4. Write a JavaScript function to count the number of vowels
//  in a String argument.


//  let str = "gokulnamkin";
//  function countvowels(str){
//     let count = 0;
//     for (let i=0; i<str.length; i++){
//         if(
//             str.charAt(i) == "a"||
//             str.charAt(i) == "e"||
//             str.charAt(i) == "i"||
//             str.charAt(i) == "o"||
//             str.charAt(i) == "u"
//         ){
//             count++;
//         }
//     }
//     return count;
// }

// Qs5. Write a JavaScript function to generate a random number within a range (start,
// end).

let start = 100;
let end = 200;
function generateRandom(start,end){
    let diff = end - start;
    return Math.floor(Math.random()*diff)+start;
}
 