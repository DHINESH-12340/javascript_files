let str = "Hello123@World!";

let vowels = 0;
let consonants = 0;
let digits = 0;
let special = 0;

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    if (/[0-9]/.test(ch)) {
        digits++;
    }
    else if (/[a-zA-Z]/.test(ch)) {

        if ("aeiouAEIOU".includes(ch)) {
            vowels++;
        } else {
            consonants++;
        }
    }
    else {
        special++;
    }
}

console.log("Vowels =", vowels);
console.log("Consonants =", consonants);
console.log("Digits =", digits);
console.log("Special Characters =", special);