// let msg = ("   pavan    ");


// let name = "PAVAN DON";
// let msg = "error";
// console.log(msg.toUpperCase());

// let msg = "ILoveCoding"


// method chaining
// let msg = "   hello   ";
// let newMsg = msg.trim();
// console.log("after trim : ",newMsg");
// newMsg = newMsg.toUpperCase();
// console.log("after uppercase : ",newMsg);

// let newMsg = msg.trim().toUpperCase();
// console.log(newMsg);

// let msg = "Gokulnamkin";
// console.log(msg.slice(1,5));//10-3=>7

// QS.for the given String:
// let msg = "help!";
// Trim it & covert it to uppercase
// let msg = "help!";
// console.log(msg.trim().toUpperCase());

// let name = "Apnacollage";


// ARRAY

// let student=["mango","aoole","litchi"];


// let cars = ["maruti","audi","toyota"];


// let primary = ["red","yellow","blue"];
// let secondary = ["orange","green","violet"];

// let months = ["january","july","march","august"];



// Qs1. Write a JavaScript program to get the first n elements of an array. [n can be any
// positive number].
// For example: for array [7, 9, 0, -2] and n=3
// Print, [7, 9, 0]


// let arr = [7,9,0,-2];
// let n = 3;
// let ans = arr.slice(0,n);
// console.log(ans);


// Qs2. Write a JavaScript program to get the last n elements of an array. [n can be any
// positive number].
// For example: for array [7, 9, 0, -2] and n=3
// Print, [9, 0, -2]

// let arr = [7,9,0,-2];
// let n = 3;
// let ans = arr.slice(arr.length-n);
//  console.log(ans);


// Qs3. Write a JavaScript program to check whether a string is blank or not.

// let str= prompt("please enter a string");
// if (str.length == 0) {
//     console.log("string is empty");
// }
// else {
//     console.log("string is not empty");
// }

// Qs4. Write a JavaScript program to test whether the character at the given (character)
// index is lower case.

// let str = ("Gokul Namkin");
// let idx = 3;
// if(str[idx]== str[idx].toLowerCase()){
//     console.log("character is LowerCase");
// }
// else {
//     console.log("character is not LowerCase");
// }
   

// Qs5. Write a JavaScript program to strip leading and trailing spaces from a string.

// let str =prompt ("Gokul Namkin");
// console.log(`orignal string=${str}`);
// console.log(`string without spaces = ${str.trim()}`);

// Qs6. Write a JavaScript program to check if an element exists in an array or not.

let arr =["hello","a","23","64","99",-6];
let item = 0;
if(arr.indexOf(item)!= -1){
    console.log("element exists in array");
}
else {
    console.log("element doesn't exist in array");
}
