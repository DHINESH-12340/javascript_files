let str = "madam";

function isPalindrome(input) {
    if (!input) {
        return false;
    }
    const clean = String(input).replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const reverse = clean.split("").reverse().join("");

    return clean === reverse;
}

if (isPalindrome(str)) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}
