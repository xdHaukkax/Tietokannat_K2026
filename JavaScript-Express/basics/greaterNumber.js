
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the first number: ", function(first) {
    rl.question("Enter the second number: ", function(second) {

        first = Number(first);
        second = Number(second);

        if (first > second) {
            console.log("The greater number is: " + first);
        } else if (second > first) {
            console.log("The greater number is: " + second);
        } else {
            console.log("The numbers are equal.");
        }

        rl.close();
    });
});
