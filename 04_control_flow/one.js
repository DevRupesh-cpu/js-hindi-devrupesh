// if
const isUserLoggedIn = true
const temprature = 41

// if (temprature === 40 ){
//     console.log("less then 50");
    
// } else {
//     console.log("temprature is grater then 50");
// }

// console.log("execute");

// <, >, <=, >=, ==, !=, ===, !==

// const score = 200

// if (score > 100) {
//     const power = "fly"
//     console.log(`user power: ${power}`);
    
// }

// const balance = 1000

// if (balance > 500) console.log("test");

// if (balance < 500) {
//     console.log("less then 500");
// } else if (balance < 750) {
//     console.log("less then 750");
    
// }else if (balance < 900) {
//     console.log("less then 900");
    
// } else {
//     console.log("less then 1200");
    
// }

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard ) {
    console.log("allow to buy course");
    
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("user logged in");
    
}