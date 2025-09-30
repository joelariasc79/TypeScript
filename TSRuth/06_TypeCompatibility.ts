// ******************************************
// Types Compatibility
// ******************************************


// ******************************************
// Structural Typing
// ******************************************

// TypeScript uses a concept called structural typing to determine if two types are compatible. T
// his means that if Type B has all the properties required by Type A, then Type A and Type B are 
// considered compatible, regardless of their names.

// How it works: This is also known as "duck typing" ("if it walks like a duck and quacks 
// like a duck, then it's a duck"). TypeScript checks the structure of objects, not their names. 
// This makes it more flexible than nominal typing found in languages like Java.

// Example:


interface Named {
  name: string;
}

class Person1 {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    let lastName: string;
    lastName = " Perez";

    name + lastName;

    this.name = name;
    this.age = age;
  }
}

let named: Named;
let person1 = new Person1("Bob", 25);

// This is valid because `Person` has the `name` property required by `Named`
named = person1; // OK


// ******************************************
// Compatibility Rules
// ******************************************

// Unlike languages with nominal typing (like Java or C#) where types must have the same name 
// to be compatible, TypeScript's compatibility is based solely on the structure of the types.

// -------------------------------------------
// 1. The Basic Rule: A is assignable to B if A has at least all the members of B.
// -------------------------------------------

// This is the core principle. An object can be assigned to a more general type as 
// long as it contains the required properties.


interface Point2D {
  x: number;
  y: number;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

let p2d: Point2D = { x: 1, y: 2 };
let p3d: Point3D = { x: 1, y: 2, z: 3 };

// This is valid: A Point3D can be assigned to a Point2D
// because it has all the properties of Point2D.
p2d = p3d; // OK

// This is an error: A Point2D cannot be assigned to a Point3D
// because it is missing the `z` property.
//  p3d = p2d; // Error: Property 'z' is missing.

// -------------------------------------------
// 2. Function Compatibility
// -------------------------------------------

// Function compatibility is determined by two factors:

// Parameter Count: A function with fewer parameters is assignable to a function with more parameters.


let func1 = (a: number) => 0;
let func2 = (a: number, b: number) => 0;

func2 = func1; // OK: `func1` can be assigned to `func2` because `func2` has an extra, unused parameter.
// func1 = func2; // Error: `func1` expects only one parameter.

// Parameter Types & Return Types: For a function to be compatible, its parameters must be assignable 
// to the corresponding parameters of the target function, and its return type must be assignable to the target's return type.


// -------------------------------------------
// 3. Enum Compatibility
// -------------------------------------------

// Enums have specific compatibility rules:
// 1. Enums with different members are not compatible.
// 2. A numeric enum is compatible with number.
// 3. A string enum is not compatible with string.


enum Gender {
    Male,      // 0
    Female,    // 1
    IdontKnow  // 2
}

// -------------------------------------------
// 4. Class Compatibility
// -------------------------------------------

// Class compatibility is also based on structure. If a class has a private or protected member, 
// it can only be assigned to a type that has the same private or protected member declared in the same class. 
// This is an exception to the structural typing rule.


// -------------------------------------------
// 5. any and unknown
// -------------------------------------------

// any: A type of any is compatible with every other type. It can be assigned to any type and any 
// type can be assigned to it, effectively opting out of the type-checking system.


let myAny: any = 42;
myAny = "hello"; // No error
myAny = false;   // No error
myAny = 45;   // No error

let myString: string = myAny; // No error

myAny.thisFunctionDoesNotExist(); // No error, but will throw a runtime error



// unknown: This is a safer alternative to any. It is compatible with every other type, 
// but nothing is compatible with it (except any itself). This means you must first perform a 
// type check to narrow unknown before you can perform any operations on it.


let myUnknown: unknown = "hello";

// myString = myUnknown; // Error: Type 'unknown' is not assignable to type 'string'.

// Type check to narrow the type
// if you want to use an unknown variable you need first to verify which type it has
if (typeof myUnknown === 'string') {
    let myString: string = myUnknown; // No error after type narrowing
    console.log(myUnknown.toUpperCase()); // No error after type narrowing
}