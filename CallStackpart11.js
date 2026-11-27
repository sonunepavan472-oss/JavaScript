// function one () {
//     return 1;
// }

// function two(){
//     return one() + one();
// }

// function three() {
//     let ans = two() + one()
//     console.log(ans);
// }


// function savetoDb(data){
//     let internetSpeed = Math.floor(Math.random() *10) +1;
//     if (internetSpeed > 4){
//         console.log("your data was saved");
//     } else {
//         console.log("weak connection. data not saved");
//     }
// }

// savetoDb (
//     "Gokul Namkin",
//     () => {
//         console.log("success : your data was saved");
//         savetoDb(
//             "hello World",
//             () => {
//                 console.log("success2 : your data2 was saved");
//         savetoDb(
//             "Pavan",
//             () => {
//                 console.log("success3 : your data3 was saved");
//             },
//             () => {
//                 console.log("failure3 : weak connection");

//             }
//         );

//             },
//             () => {
//                 console.log("failure2 : weak connection");
//             }
//         );
//     },
//     () =>{
//         console.log("failure : weak connection.data not saved");
//     }
// );



//PROMISE

function savetoDb(data) {
    return new Promise((resolve,reject) => {
        let internetSpeed = Math.floor(Math.random()*10)+1;
        if(internetSpeed > 4){
            resolve("success : data was saved");
        } else {
            reject("failure : weak connection");
        }
    });
}

// savetoDb("apna college");