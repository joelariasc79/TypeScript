// // Type Guards
// // Type guards are a way to narrow down the type of a variable within a conditional block. 
// // They are essential for working with union types to ensure you are accessing properties 
// // that exist on a specific type.
// // Example:
// // Using the typeof operator to check if a variable is a string before calling a string method.
// // TypeScript
// function printId(id) {
//     if (typeof id === "string") {
//         // TypeScript knows `id` is a string here
//         console.log(id.toUpperCase());
//     }
//     else {
//         // TypeScript knows `id` is a number here
//         console.log(id);
//     }
// }
// var id2;
// id2 = "abc-123"; // Correcto
// id2 = 123; // Correcto
// // id2 = true;
// // console.log("id: " + id);
// printId("Hello");
// printId(6.7);
// // printId(true); // not valid
// // Common type guards include typeof, instanceof, and custom user-defined type guards.
