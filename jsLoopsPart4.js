// loops

// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);

// for (let i=1; i<=5;i++ ){
//     console.log(i);
// }

// for (let i=10; i>=1; i=i--)
// {
//     console.log(i);
// }

// print all odd numbers (1 to 15)

// for (let i=1; i<=15; i=i+2)
// {
// console.log(i);
// }

// console.log("backwards");

// for (let i=15; i>=1; i=i-2){
//     console.log(i);
// }

// print all even numbers (2 to 10)

// for (let i=2; i<=10000; i=i+2){
//     console.log(i);
// }

// console.log("backwards");

// for (let i=10; i>=2; i=i-2){
//     console.log(i);
// }

// print the multiplication table of 5

// let n = prompt("write your table");
// n = parseInt(n);
// for (let i=n; i<=n*10; i=i+n){
//     console.log(i);
// }


// for (let i=5; i<=50; i=i+5){
//     console.log(i);
// }


// nested  for loop
// for (let i=1; i<=3; i++){
//     console.log(`outer loop ${i}`);
//     for(let j=1; j<=3; j++){
//         console.log(j);
//     }
// }

// While Loop
// let i=0;
// while (i<=20){
//     console.log(i);
//     i++;
// }

// favMovie
// const favMovie = "avatar";
// let guess = prompt("guess my favorite movie");
// while((guess != favMovie)&&(guess !="quit"));
// {
// guess = prompt("wrong guess.please try again");
// }
// if(guess== favMovie){
//     console.log("congrats!!");
// }
// else {
//     console.log("you quit");
// }

// break
// // let i=1;
// // while(i<=5){
// //     if(i==3){
// //         break;
// //     }
// //     console.log(i);
// //     i++;
// }
// console.log("we used break at 3")

// loops with array
// let fruits = ["mango","apple","banana","litchi","orange",];
// fruits.push("pineapple");
// // for (let i=0; i<fruits.length; i++){
// //     console.log(i,fruits[i]);
// // }
// // backwards dirction cha EG
// for(let i=fruits.length-1;i>=0;i--){
//     console.log(i,fruits[i]);
// }


// Loops With Arrays
// let heroes = [
//     ["ironman","spiderman","thor"],
//     ["superman","wonder woman","flash"]
// ]

// for(let i=0; i<heroes.length; i++){
//     console.log(i,heroes[i],heroes[i].length);
//     for(let j=0; j<heroes[i].length; j++){
//         console.log(`j=${j},${heroes[i][j]}`);
//     }
// }


// for of loop
// let fruits = ["mango","apple","banana","orange","litchi"];
// for(fruit of fruits){
//     console.log(fruits);
// }
// for(char of "apnacollege"){
//     console.log(char);
// }