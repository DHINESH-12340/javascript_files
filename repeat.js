let str = "swiss";
let repeatedChar = null;
let repeatedIndex = -1;

for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    let count = 0;

    for (let j = 0; j < str.length; j++) {
        if (ch === str[j]) {
            count++;
        }
    }

    if (count > 1) {
        repeatedChar = ch;
        repeatedIndex = i;
        break;
    }
}

if (repeatedChar !== null) {
    console.log("Character =", repeatedChar);
    console.log("Index =", repeatedIndex);
} else {
    console.log("No repeated character found.");
}
