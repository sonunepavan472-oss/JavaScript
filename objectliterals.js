// const student = {
//     name: "pavan",
//     age: 22,
//     marks: 99,
//     city:"lonar"
// };

// let delhi ={
//     latitude:"28.4434N",
//     longitude:"77.1025E"
// };

// THREAD/TWITTER POST
// Create an object literal for the properties of twitter post which includes

// const post ={
//     username:"@sonune216",
//     content:"this is my #firstpost",
//     likes:"150K",
//     repost:111,
//     tags:["@apnacollege,@delta"]
// };


// object of objects (nested)

// const classInfo = {
//     pavan:{
//         garde:"A+",
//         city:"pune"
//     },
//     mayur:{
//         garde:"A",
//         city:"Nashik"
//     },
//     om:{
//         garde:"O",
//         city:"Amravti"
//     }
// };



// Array of objects

// const Info = [
//     {
//          name:"pavan",
//       grade:"A+",
//       city:"Pune"  
//     },
//     {
//         name:"Mayur",
//       grade:"A",
//       city:"Nashik"},
//     {
//         name:"Om",
//       grade:"O",
//       city:"Amravati"
//     }
// ];


// Guessing Game
// user enters a max number & then tries to guess a random generated number between 1 to max.

// const max = prompt("enter the max number");
// const random = Math.floor(Math.random()*max)+1;
// let guess = prompt("guess the number");
// while(true){
//     if(guess=="quit"){
//         console.log("user quit");
//         break;
//     }
//     if(guess == random){
//         console.log("you are right! congrats!! random number was",random);
//         break;
//     } else if(guess < random){
//         guess = prompt("hint : your guess was too samll.please try again");
//     } else {
//         guess = prompt("hint : your guess was too large.please try again");
//     }
//     }



// JS (Part 5)
// Practice Questions

// Qs1. Create a program that generates a random number representing a dice roll.
// [The number should be between 1 and 6].

// let dice = Math.floor(Math.random() * 6) + 1;
// console.log(dice);

// Qs2. Create an object representing a car that stores the following 
// properties for the
// car: name, model, color.
// Print the car’s name.

// const car = {
    
//         name:"mahindra",
//         model:"XUV",
//         color:"white"
//     };
//     console.log(car.name);

// Qs3. Create an object Person with their name, age and city.
// Edit their city’s original value to change it to “New York”.
// Add a new property country and set it to the United States

// const Person = {
// name: "Pavan",
// age: 21,
// city: "Pune",
// };
// Person.city = "New York";
// Person.country = "United States";
// console.log(Person);
