// // linking js file

// console.log("Hello World!");
// console.log("Apna College");
// let a= 10;
// let b=5;
// console.log("sum is : ",a+b);

// // Template literals

// let pencilprice = 10;
// let erasorprice = 10;
// // let output = "the total price is :" + (pencilprice + erasorprice) + "Rupees.";

// console.log(`the total price is : ${pencilprice+erasorprice}Rupees.`);


// if statements

// console.log("before my if statement");
// let age = 22;
// if (age >=18){
//     console.log("you can vote");
//    } 
// if (age<18){
// console.log("you can not vote");
// }



// let firstName = "mayur";
// if (firstName =="pavan"){
//     console.log(`Welcome ${firstName}`);
// }



// let color = "blue";
// // traffic light System

// if (color ==="red"){
//     console.log("Stop! light color is red");
// }

// if (color ==="yellow"){
//     console.log("Go slow! light color is yellow");
// }
// if (color ==="green"){
//     console.log("GO! light color is green");
// }
// else {
//     console.log("traffic light is broken");
// }




// else if statements
// let marks= 99;
// if (marks >=80){
//     console.log("A+");
// }
// else if (marks >=60){
//     console.log("A")
// }
// else if (marks >=33){
//     console.log("B")
// }
// else if (marks >=33){
//     console.log("F")
// }


// QS. create a System to calculate popcorn price based on the size customer asked for:

// let size= "L";
// if (size==="XL"){
//     console.log("price is Rs.250")
// }
// else if(size==="L"){
//     console.log("price is Rs.200")
// }
// else if(size==="M"){
//     console.log("price is Rs.100")
// }
// else {
//     console.log("price is Rs.50")
// }

// let marks =32;
// if (marks >= 33){
//     console.log("Pass");
//     if(marks >= 80){
//         console.log("Grade :O");
//     }
//     else {
//         console.log("Grade : A");
//     }
// }

// else {
//     console.log("Better luck next time");
// }




// QS. A "good string" is a string that starts with the letter "a" & has a length > 3. write a 
// program to find if a string is good or not.

// let str = "apple";
// if (str[0] === "a" && str.length > 3){
//     console.log("good string");
// }
// else {
//     console.log("not a good string");
// }


// switch statement

// let color ="white";
// switch (color) {
//     case "red":
//         console.log("stop");
//         break;
//         case "yellow":
//         console.log("slow down");
//         break;
//         case "green":
//         console.log("go");
//         break;
//         default:
//         console.log("light is broken");
//         break
// }


// QS.use switch statement to print the day of the week using a number variable 'day'
//  with values 1 to 7
//  1=Monday,2=tuesday,&so on

// let day = 7;
// switch (day) {
//     case 1:
//         console.log("monday");
//         break;
//         case 2:
//         console.log("Tuesday");
//         break;
//         case 3:
//         console.log("Wedneday");
//         break;
//         case 4:
//         console.log("Thursday");
//         break;
//         case 5:
//         console.log("Friday");
//         break;
//         case 6:
//         console.log("Saturday");
//         break;
//         case 7:
//         console.log("Sunday fun day");
//         break;
//         default :
//         console.log("wrong day!")
// }

// console.log("this is a simple log");
// console.error("this is an error msg");
// console.warn("this is a warning msg");


//  let firstName = prompt("enter first Name");
//  let lastName = prompt("enter last Name");
//  let msg = " Welcome " + firstName +" "+lastName + "!";
//  alert(msg);



// JS (Part 2)
// Practice Questions

// Qs1. Create a number variable num with some value.
// Now, print “good” if the number is divisible by 10 and print “bad” if it is not.

// let num = 5;
// if(num % 10==0){
//     console.log("good");
// }
// else {
//     console.log("bad");
// }


// Take the user's name & age as input using prompts.
// Then return back the following statement to the user as an alert (by substituting
// their name & age) :
// name is age years old.
// [Use template Literals to print this sentence]


// let name = prompt("please enter your name");
// let age = prompt("Please enter your age")
// alert(`${name} is ${age} years old.`);


// Qs3. Write a switch statement to print the months in a quarter.
// Months in Quarter 1 : January, February, March
// Months in Quarter 2 : April, May, June
// Months in Quarter 3 : July, August, September
// Months in Quarter 4: October, November, December
// [Use the number as the case value in switch]


// // let quarter = 1;
// // switch (quarter) {
// //     case 1:console.log("january, February,March");
// //     break;
// //     case 2:console.log("April, may,june");
// //     break;
// //     case 3:console.log("july, August,September");
// //     break;
// //     case 4:console.log("October, November,December");
// //     break;
//     default : console.log("Not A QUARTER!")
// }


// Qs4. A string is a golden string if it starts with the character ‘A’ or ‘a’ and has a total
// length greater than 5.
// For a given string print if it is golden or not.

// let str = "apples";
// if((str[0]=='a'|| start[0]=='A') && (str.length >5)){
//     console.log("golden String");
// }
// else {
//     console.log("not a golden String");
// }

// Qs5. Write a program to find the largest of 3 numbers.

// let a = 5;
// let b = 18;
// let c = 13;
// if(a>b){
//     if(a>c){
//         console.log(a,"is largest");
//     }
//     else {
//         console.log(c,"is largest");
//     }

// }else {
//     if(b > c){
//         console.log(b,"is largest");
//     }
//     else {
//         console.log(c,"is largest");
//     }
// }

// Qs6 (Bonus). Write a program to check if 2 numbers have the same last digit.
// Eg : 32 and 47852 have the same last digit i.e. 2

let num1 = 32;
let num2 = 47852;

if ((num1%10) == (num2%10)){
    console.log("numbers have the same last digit which is,num1%10");

}else {
    console.log( "numbers dont't have the same last digit");
}
