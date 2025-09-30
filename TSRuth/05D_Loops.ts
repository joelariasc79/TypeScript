// ******************************************
// Cycles (Loops)
// ******************************************

// Cycles or loops are used to repeat a block of code a certain number of times or while a condition is true.

// ******************************************
// 1. for Loop
// ******************************************

//The traditional for loop is used when you know exactly how many times you want to loop. It consists of three parts: initialization, a condition, and a final expression.

for (let i = 0; i < 5; i++) {
    console.log("Iteration number " + i);
}

// This loop will execute 5 times, with i ranging from 0 to 4.

// ******************************************
// 2. for...of Loop
// ******************************************

//This loop is a modern and simpler way to iterate over the elements of an array or other iterable objects.

let fruits1: string[] = ["Apple", "Banana", "Cherry"];

for (let fruit of fruits1) {
    console.log(fruit);
}
// Output:
// Apple
// Banana
// Cherry

// ******************************************
// 3. for...in Loop
// ******************************************

// This loop is used to iterate over the properties of an object. It should be used with caution on arrays as it can return indexes as strings and may include unexpected properties.


let person = { name: "Alice", age: 30 };

for (let key in person) {
    console.log(key + ": " + person[key]);
}
// Output:
// name: Alice
// age: 30

// ******************************************
// 4. while Loop
// ******************************************

// The while loop executes a block of code as long as a specified condition is true. The condition is checked at the beginning of each iteration.

let count: number = 0;
while (count < 3) {
    console.log("Count is " + count);
    count++;
}

// Output:
// Count is 0
// Count is 1
// Count is 2

// ******************************************
// 5. do...while Loop
// ******************************************

// The do...while loop is similar to the while loop, but it guarantees that the code block will be executed at least once before the condition is checked.

let i: number = 0;
do {
    console.log("Value is " + i);
    i++;
} while (i < 0);

// Output:
// Value is 0

// In this example, the loop runs once even though the condition i < 0 is initially false.