// let smallImages = document.getElementsByClassName("oldImg");
// for(let i =0; i< smallImages.length; i++){
//     smallImages[i].src = "spiderman_img.png";
//         console.log(`value of image no. ${i} is changed.`);
// }


// console.dir(document.querySelectorAll("p"));

// console.dir(document.querySelector("#description"));

// console.dir(document.querySelector(".oldImg"));

// console.dir(document.querySelectorAll("div a"));


// let links = document.querySelectorAll(".box a");

// // // for (link of links) {
// // //     link.style.color = "red";
// // }

// // OR
// for (let i=0; i<links.length; i++){
//     link[i].style.color = "green";
// } 

// PracticeQS.
// add the following elements to the container using only javascript and the DOM method.
// i) <p> with red text that says "Hey I'm red!"
// ii) an <h3> with blue text that says "I'm a blue h3!"
// iii) a <div> with a black border and pink background color with the following elements inside of it:
// anothet <h1> that says "I'm in a div"
// a <p> that says "ME TOO!"

// let para1 = document.createElement("p");
// para1.innerText = "Hey I'm red";
// document.querySelector("body").prepend(para1);

// para1.classList.add("red");

// let h3 = document.createElement("h3");
// h3.innerText = "I'm a blue h3!";
// document.querySelector("body").prepend(h3);

// h3.classList.add("blue");

// let div = document.createElement("div");
// let h1 = document.createElement("h1");
// let para2 = document.createElement("p");

// h1.innerText = "I'm in a div";
// para2.innerText = "ME TOO!";

// div.append(h1);
// div.append(para2);
// div.classList.add("box");

// document.querySelector("body").prepend(div);



// JS (Part 9)
// Practice Questions
// Qs1. Create a new input and button element on the page using JavaScript only. Set the
// text of button to “Click me”

let button = document.createElement("button");
let input = document.createElement("input");
button.innerText = "click me";

document.querySelector("body").append(input);
document.querySelector("body").append(button);


// Qs2. Add following attributes to the element :
// - Change placeholder value of input to “username”
// - Change the id of button to “btn”

button.setAttribute("id","btn");
input.setAttribute("placeholder","username");

// Qs3. Access the btn using the querySelector and button id. Change the button
// background color to blue and text color to white.

let btn = document.querySelector("#btn");
btn.classList.add("btnStyle");


// Qs4. Create an h1 element on the page and set its text to “DOM Practice” underlined.
// Change its color to purple.

let h1 = document.createElement("h1");
h1.innerHTML = "<u>DOm Practice</u>";
document.querySelector("body").append(h1);


// Qs5. Create a p tag on the page and set its text to “Apna College Delta Practice”,
// where Delta is bold

let p = document.createElement("p");
p.innerHTML = "Apna College <b>Delta</b> practice";
document.querySelector("body").append(p);