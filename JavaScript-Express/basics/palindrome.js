
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a word: ", function(word) {

    const reversed = word.split("").reverse().join("");

    if (word.toLowerCase() === reversed.toLowerCase()) {
        console.log(word + " is a palindrome.");
    } else {
        console.log(word + " is not a palindrome.");
    }

    rl.close();
});
