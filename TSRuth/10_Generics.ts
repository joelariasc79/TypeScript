// TypeScript Generics: Writing Reusable Code
// Generics are tools that enable you to write reusable code components that can work with a variety of types rather than a single one. They allow you to define type parameters that can be substituted with specific types when the component (like a function, class, or interface) is used.

// Why Use Generics? (The Problem with any)
// The primary goal of generics is to provide type safety without sacrificing flexibility.

// The Problem: Losing Type Information

// Consider a simple function that returns whatever is passed into it (an "identity" function):

// // ❌ Using 'any' sacrifices type safety
// function identityAny(arg: any): any {
//     return arg;
// }

// const num = identityAny(10); // Type of 'num' is 'any'
// num.toFixed(2); // OK
// num.toUpperCase(); // OK at compile time (Runtime Error!)

// When you use any, you lose all the helpful type information that TypeScript provides, making runtime errors more likely.

// The Solution: Using Generics (<T>)

// By introducing a generic type variable, often denoted as T (for Type), the function can capture the type of the argument and use it as the return type.

// // ✅ Using '<T>' maintains type safety
// function identity<T>(arg: T): T {
//     return arg;
// }

// // 1. TypeScript infers the type as 'number'
// const safeNum = identity(10);
// // safeNum is type 'number'
// safeNum.toFixed(2); // OK
// // safeNum.toUpperCase(); // Error: Property 'toUpperCase' does not exist on type 'number'.

// // 2. Explicitly setting the type
// const safeStr = identity<string>("hello world");
// // safeStr is type 'string'

// In the example above, T acts as a placeholder that is replaced by the actual type (number or string) when the function is called.

// Key Use Cases and Syntax
// Generics can be applied to functions, interfaces (or type aliases), and classes.

// 1. Generic Functions

// As seen with the identity function, generics are placed in angle brackets (<>) immediately following the function name.

// // A function that returns a random element from an array
// function getRandomElement<T>(items: T[]): T {
//     const index = Math.floor(Math.random() * items.length);
//     return items[index];
// }

// const numbers = [10, 20, 30];
// const randomNum = getRandomElement(numbers); // T is inferred as 'number'

// const names = ["Alice", "Bob", "Charlie"];
// const randomName = getRandomElement(names); // T is inferred as 'string'

// 2. Generic Interfaces and Type Aliases

// You can define interfaces or types that are parameterized by one or more type variables.

// // Interface for a key-value storage item (T for Value, K for Key)
// interface KeyValuePair<T, K = string> {
//     key: K;
//     value: T;
// }

// // Example 1: Value is string, Key defaults to string
// const user: KeyValuePair<string> = {
//     key: "username",
//     value: "typer_master"
// };

// // Example 2: Value is number, Key is number
// const product: KeyValuePair<number, number> = {
//     key: 101,
//     value: 99.99
// };

// 3. Generic Classes

// Classes can also be generic, allowing them to manage data of any specific type while maintaining type safety.

// class Queue<T> {
//     private items: T[] = [];

//     enqueue(item: T): void {
//         this.items.push(item);
//     }

//     dequeue(): T | undefined {
//         return this.items.shift();
//     }
// }

// // Create a queue specifically for Date objects
// const dateQueue = new Queue<Date>();
// dateQueue.enqueue(new Date());
// // dateQueue.enqueue("Today"); // ❌ Error: Argument of type 'string' is not assignable to parameter of type 'Date'.

// Generic Constraints (extends)
// Sometimes, you need a generic function to work only with types that have certain properties. You can use the extends keyword to define a constraint.

// Example: Requiring a length property

// If you want a function to log the length of an argument, you need to ensure that the argument has a .length property.

// // Define an interface that all constrained types must implement
// interface Lengthwise {
//     length: number;
// }

// // The generic type T must extend (conform to) the Lengthwise interface
// function printLength<T extends Lengthwise>(arg: T): T {
//     console.log(arg.length); // Now TypeScript knows 'arg' has a 'length' property
//     return arg;
// }

// // This works because 'string' has a length property
// printLength("Hello"); // Output: 5

// // This works because 'number[]' (array) has a length property
// printLength([1, 2, 3]); // Output: 3

// // printLength(5); // ❌ Error: Argument of type 'number' is not assignable to parameter of type 'Lengthwise'.

// Generics are the building blocks for most modern, large-scale TypeScript libraries and frameworks (like Angular's HttpClient itself), enabling robust, type-safe API consumption.