// let btns = document.querySelectorAll("button");

// for (btn of btns){
//     // btn.onclick = sayHello;
//     // btn.onclick = sayName;

//     // btn.addEventListener("click",sayHello);
//     // btn.addEventListener("click",sayName);  
//     btn.addEventListener("dblclick",function(){
//         console.log("you double clicked me");
//     });
// }
    
//     function sayHello()
//         {
//             alert("Hello!");
//         }

//         function sayName(){
//             alert("Apna College");
//         }
    

// let p = document.querySelector("p");

// p.addEventListener("click",function() {
// console.log("parah was clicked");
// });

// let box = document.querySelector(".box");
// box.addEventListener("mouseenter",function () {
//     console.log("mouse inside div");
// });

// let inp = document.querySelector("input");

// inp.addEventListener("keydown",function (event){
//     console.log(event.key);
//     console.log("key was pressed");
// });
// inp.addEventListener("keyup",function(){
//     console.log("key was released");
// });

let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click",function(){
    console.log("div was clicked");
});

ul.addEventListener("click",function(event){
    event.stopPropagation();
    console.log("ul was clicked");
});

for (let li of lis) {
    li.addEventListener("click",function(event) {
    event.stopPropagation();
    console.log("li was clicked");
});


}

