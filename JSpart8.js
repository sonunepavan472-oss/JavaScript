//Array Methods
// forEach


// let arr = [1,2,3,4,5];

// arr.forEach((el) => {
//     console.log(el);
// });

// OR

// arr.forEach(function (el) {
//     console.log(el);
// });

// OR

// let arr = [
//     {
//     name:"aman",
//     marks: 95,
//     },
//     {
//     name:"shradha",
//     marks:94.5,
//     },
//     {
//     name:"mayur",
//     marks:99,
//     },
// ];
// arr.forEach((student) =>{
//     console.log(student.marks);
// });

// MAP

//  let students = [
//     {
//     name:"aman",
//     marks: 95,
//     },
//     {
//     name:"shradha",
//     marks:94.5,
//     },
//     {
//     name:"mayur",
//     marks:99,
//     },
// ];
// let gpa = students.map((el) => {
//     return el.marks / 10;
// });


//Filter

// let num = [1,2,3,4,5,6,7,8,9,10,11,12];
// let ans = num.filter((el) =>{
//     // return el % 2 ==0; //even        //even-> true,odd ->false
//     return el % 2 !=0;
// });



// Reduce method
// let nums = [1,2,3,4];
// let finalVal = nums.reduce ((res, el) =>{
//     console.log(res);
//     return res + el;
// });
// console.log(finalVal);


// Practice QS
// check if all numbers in our array are multiples of 10 or not

// let nums = [10,20,30,40];
// let ans = nums.every((el) => el % 10 ==0);
// console.log(ans);


// QS2. create a function to find the min number in an array.
// function getMin(nums){
//     let min = nums.reduce((min,el)=>{
//         if (min < el){
//             return min;
        
//         }else {
//             return el;
//         }
//     });
//     return min;
// }
// let nums = [10,20,30,40,1];

// DEFALUT PARAMETERS
// function sum(b,a=2,){
//     return a+b;
// }
// sum(1,3);//4
// sum(1);


// Destructuring

// let names = ["tony","brucy","peter","steve","abc","xyz","pyq"];
// // long method
// // let winner = names[0];
// // let eunnerup = names[1];
// // let secondrunnerup = name[2];
// // short method  Destructuring
// let [winner,runnerup,...other] = names;

// Destructuring object

// const student = {
//     name : "karan",
//     age : 14,
//     class : 9,
//     subjects: ["hindi","english","math","science"],
//     username: "karan@123",
//     password: "abcd",
//     city:"pune",
// };

// let {username: user, password: secret, city:place="mumbai"}=student;


// JS (Part 8)
// Practice Questions
// Qs1. Square and sum the array elements using the arrow function and then find the
// average of the array

// let nums = [1,2,3,4,5];
// const Square = nums.map((num) => num * num);
// console.log(Square);

// let sum = Square.reduce((acc,cur) => acc + cur,0);
// let avg = sum / nums.length;
// console.log(avg);

// Qs2. Create a new array using the map function whose each element is equal to the
// original element plus 5.

// let numbers = [2,4,6,8,-2,-4];
// console.log(numbers.map((numbers) => numbers + 5));

// Qs3. Create a new array whose elements are in uppercase of words present in the
// original array.

// let string = ["adam","bob","catlyn","donald","eve"];
// console.log(string.map((string)=> string.toUpperCase()));



// Qs4. Write a function called doubleAndReturnArgs which accepts an array and a
// variable number of arguments. The function should return a new array with the original
// array values and all of the additional arguments doubled.

// const doubleAndReturnArgs = (arr,...args) =>[
//     ...arr,
//     ...args.map((v)=>v*2),
// ];
// doubleAndReturnArgs([1,2,3,],4,4);//[1,2,3,8,8]
// doubleAndReturnArgs([2],10,4); //[2,20,8]


// Qs5. Write a function called mergeObjects that accepts two objects and returns a new
// object which contains all the keys and values of the first object and second object.

const mergeObjects = (obj1,obj2) => ({...obj1, ...obj2});
mergeObjects ({ a:1, b:2 },{c:3, d:4});//{a:1,b:2,c:3,d:4}

