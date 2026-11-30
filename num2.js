const input = prompt("Enter a number:");
const n = Number(value);

if (value === "" || !Number.isFinite(n)) {
    console.log("Please enter a valid number");
} else if (n > 0) {
    console.log("Positive");
} else if (n < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}


// let n = prompt("Enter a number:");

// if (n % 2 == 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }


// let a = prompt("Enter first number:");
// let b = prompt("Enter second number:");
// let c = prompt("Enter third number:");

// if (a >= b && a >= c) {
//     console.log(a + " is the largest");
// } else if (b >= a && b >= c) {
//     console.log(b + " is the largest");
// } else {
//     console.log(c + " is the largest");
// }


// let n = prompt("Enter a number:");
// let prime = true;

// if (n <= 1) {
//     prime = false;
// } else {
//     for (let i = 2; i < n; i++) {
//         if (n % i == 0) {
//             prime = false;
//             break;
//         }
//     }
// }
// if (prime) {
//     console.log(n + " is a Prime Number");
// } else {
//     console.log(n + " is not a Prime Number");
// }


// let start = prompt("Enter starting number:");
// let end = prompt("Enter ending number:");

// for (let n = start; n <= end; n++) {
//     let prime = true;

//     if (n <= 1) {
//         prime = false;
//     } else {
//         for (let i = 2; i < n; i++) {
//             if (n % i == 0) {
//                 prime = false;
//                 break;
//             }
//         }
//     }

//     if (prime) {
//         console.log(n);
//     }
// }



// let n = prompt("Enter a number:");
// let factorial = 1;
// for (let i = 1; i <= n; i++) {
//     factorial = factorial * i;
// }
// console.log("Factorial = " + factorial);




// let n = prompt("Enter a number:");

// for (let i = 1; i <= 10; i++) {
//     console.log(n + " x " + i + " = " + (n * i));
// }











