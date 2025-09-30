// TypeScript (TS) handles overriding and overloading differently than traditional object-oriented programming (OOP) languages like Java or C++.

// Here's how these concepts apply—or don't apply—in TypeScript, which is primarily a superset of JavaScript.

// 1. Overriding (Sobreescritura) 🛠️
// Overriding occurs in the context of inheritance when a subclass provides a specific implementation for a method that is already defined in its parent class.

// TypeScript fully supports method overriding, as it is a core feature of JavaScript's class-based inheritance model.

// Key Rules and TypeScript Behavior

// Signature Compatibility: The method signature (name and parameter types) in the subclass must be compatible with the parent class's signature. TypeScript enforces this at compile-time.

// Liskov Substitution Principle: The overriding method must generally accept the same or broader types for its parameters (contravariance) and return the same or a narrower type for its return value (covariance).

// Example of Overriding

// TypeScript
// class Animal {
//   // Parent method
//   makeSound(loudness: number): string {
//     return `Animal makes a sound at volume ${loudness}`;
//   }
// }

// class Dog extends Animal {
//   // Overriding the parent method
//   makeSound(loudness: number): string {
//     if (loudness > 10) {
//       return "WOOF!"; // Specific implementation for Dog
//     }
//     return `Barking softly at volume ${loudness}`;
//   }
// }

// const myDog = new Dog();
// console.log(myDog.makeSound(15)); // Output: WOOF!
// 2. Overloading (Sobrecarga) ⚖️
// Overloading allows a class to have multiple methods with the same name but different parameter lists (different number or types of arguments).

// TypeScript does not support true function overloading at runtime because JavaScript does not support it. In pure JavaScript/runtime, the last defined function with a given name always overwrites any previous definitions.

// However, TypeScript provides compile-time signature overloading to define how a single function implementation can be called with various signatures. This is achieved using overload signatures (or "call signatures").

// Key Principles of TypeScript Overloading

// Overload Signatures: Define the accepted ways the function can be called. These have no function body.

// Implementation Signature: A single function definition with a body. This signature must be compatible with all overload signatures and must use a union type or optional parameters to handle all possible inputs.

// Example of Overloading (Compile-Time Only)

// In this example, the add function can be called with two numbers, or with one number and one string.

// TypeScript
// // 1. Overload Signatures (Define accepted calls, no body)
// function add(a: number, b: number): number;
// function add(a: number, b: string): string;

// // 2. Implementation Signature (Handles all cases, must be broad)
// // Note: The types here must be compatible with ALL overloads (e.g., number | string)
// function add(a: number, b: number | string): number | string {
//   if (typeof b === 'number') {
//     return a + b; // Returns number
//   } else {
//     return `Result is: ${a} and ${b}`; // Returns string
//   }
// }

// // ✅ Valid calls (match overload signatures):
// let numResult = add(5, 10);     // TypeScript infers 'number'
// let strResult = add(5, "widgets"); // TypeScript infers 'string'

// // ❌ Invalid call (no matching overload signature):
// // let invalidResult = add("hello", "world"); 
// // Error: No overload matches this call.