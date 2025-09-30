// ******************************************
// Conditional Structures
// ******************************************

// Conditional structures allow you to execute a block of code only if a specific condition is met.

// ******************************************
// 1. if...else Statement
// ******************************************

// This is the most common conditional statement. It executes one block of code if the condition is true and 
// an optional else block if it is false.


let age1: number = 18;

if (age1 >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

// ******************************************
// 2. switch Statement
// ******************************************

// The switch statement is used when you need to check a variable against a list of possible values. It's often cleaner than a long chain of if...else if statements.

let day: number = 3;
let dayName: string;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break; // si no se pone el break aqui no para de ejecutar si no continua con las lines 39, 40 y 41 (que es donde aparece el break)
    case 3:
        dayName = "Wednesday";
        break; 
    default:
        dayName = "Another day";
}

console.log(dayName); // Output: "Wednesday"

// The break statement is crucial to exit the switch block after a match is found.
