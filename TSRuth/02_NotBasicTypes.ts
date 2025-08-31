// ******************************************
// 1. Tipos de Objeto
// ******************************************

// Los tipos de objeto describen la forma de un objeto, especificando las propiedades y sus tipos. 
// Es la forma más fundamental de estructurar datos en TypeScript.

// clase: define la estrctura de los objetos de la clase user
let user: {
  id: number;
  name: string;
  isLoggedIn: boolean;
};

// objecto de la clase user
user = {
  id: 1,
  name: "Alice",
  isLoggedIn: true
};

console.log("user: " + user);
console.log("user.name: " + user.name);

// ******************************************
// 2. Arrays
// ******************************************

// TypeScript te permite definir arrays que solo contienen un tipo de dato específico.

let numbers: number[] = [1, 2, 3];
numbers.push(4); // agrega 4 al final del arreglo
numbers.push(5); // agrega 5 al final del arreglo
numbers.pop(); // elimina el ultimo elemento del arreglo, es decir 5
console.log("numbers: " + numbers);


let names1: string[] = ["Bob", "Charlie"];
let names2: Array<string> = ["Bob", "Charlie"]; // Array siginfica Arreglo

console.log("names1: " + names1);
console.log("names2: " + names2);


// ******************************************
// 3. Tuplas (Tuples)
// ******************************************

// Una tupla es un array con un número fijo de elementos, donde cada elemento puede tener un tipo diferente. 
// El orden y el tipo de los elementos son estrictamente definidos.
// En JavaScript las tuplas no existen, por lo que el compilador convierte la tupla en un arregla

let person: [string, number, boolean, number];
// person = ["David", 45, true]; // Error porque tienen que ser los 4 elemenos y del tipo de dato definido 
// person = ["David", 45, true, "Jesus"]; // Error porque tienen que ser los 4 elemenos y del tipo de dato definido 
person = ["David", 45, true, 3]; // Correcto
// person = [45, "David", true, 3]; // Error, los tipos y el orden no coinciden
console.log("person: " + person);




// ******************************************
// 4. Enums o enumeraciones
// ******************************************

// Los enum o enumeraciones son una forma de definir un conjunto de constantes con nombre. 
// Por defecto, los valores son numéricos, pero también pueden ser de tipo string.
// Los enum no existen en JavaScript por lo que se transforma en un codigo equivaletne

// Enum numérico:
let meses: string = ""; // Es mala practica porque le puedes asignar cualquier valor como "Juan" y solo deberia acceptar meses de anio

enum Month {
  January,    // 0
  February,  // 1
  March,  // 2
  April  // 3
  // etc
}

enum Direction { // Los enum se pueden declarar en minuscular, pero por convension se usa la primera letra en Mayuscula
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

let direction: Direction = Direction.Left;
console.log("direction: ", direction); // Salida: 2 porque esta en la posicion 2

// let direction1: Direction = Direction.juan; // Error porque juan no es un elemento valido en la enumeracion Direction


// Enum de cadena:

enum Status {
  Success = "SUCCESS",
  Error = "ERROR"
}

let currentStatus: Status = Status.Success;
console.log("currentStatus: ", currentStatus); // Salida: "SUCCESS"


// ******************************************
// 5. Type Aliases
// ******************************************


// Type aliases let you create a new name for an existing type. They are a way to simplify 
// complex type definitions or make your code more readable by giving a meaningful name to a type. 
// They don't create a new type; they just give a new name to an existing one.

// Syntax: You use the type keyword to create an alias.

// Use Cases: Type aliases are commonly used for primitive types, union types, intersection types, and object types.


// Giving a new name to a primitive type
type Kilogram = number;
const kilogramo: Kilogram = 67;
console.log("Kilogram: " + kilogramo);

// Giving a name to a union type
type Id = number | string;

// Giving a name to an object type
type Employee = {
  id: Id; // mandatory property
  name: string; // mandatory property
  department?: string; // `?` indicates optional property
};

// Using the type alias
const myEmployee: Employee = {
  id: 101,
  name: "Jane Doe",
};


console.log("myEmployee: " + myEmployee);

// Using the type alias
const myEmployeeStr: Employee = {
  id: "Jane",
  name: "Jane Doe",
};


console.log("myEmployeeStr: " + myEmployeeStr);


// Using the type alias
// Error: beacuse id only can have a number or string, but not a boolean
// const myEmployeeBoolean: Employee = {
//   id: false,
//   name: "Jane Doe",
// };

/* 
Stack trace of:

const myEmployeeBoolean: Employee = {
  id: false,
  name: "Jane Doe",
};

joel_arias@Joels-MacBook-Pro TSRuth % tsc 02_NotBasicTypes.ts

Stack Trace:

02_NotBasicTypes.ts:157:3 - error TS2322: Type 'boolean' is not assignable to type 'Id'.

157   id: false,
      ~~

  02_NotBasicTypes.ts:130:3
    130   id: Id; // mandatory property
          ~~
    The expected type comes from property 'id' which is declared here on type 'Employee'


Found 1 error in 02_NotBasicTypes.ts:157
*/

console.log("myEmployeeStr: " + myEmployeeStr);



// ******************************************
// 6. Type Inferencia
// ******************************************


// Type inference is JavaScript's ability to automatically figure out the type of a variable, 
// function return, or expression without you having to explicitly declare it. 
// This makes your code cleaner and less verbose while still providing the benefits of type-checking.

// How it works: When you initialize a variable with a value, TypeScript analyzes the value and assigns a type to the variable.

// Example:

// ------------------------------
// Simple Variable:
// ------------------------------
let greeting = "Hello, world!"; // TypeScript infers `greeting` is a `string`
// greeting = 123; // Error: Type 'number' is not assignable to type 'string'


// ------------------------------
// Function Return Value:
// ------------------------------
function add1(a: number, b: number) {
  return a + b; // TypeScript infers the return type is `number`
}

// Este es un ejemplo en que no se infiere el valor de retorno
function add2(a: number, b: number) : number {
  return a + b;
}


// ------------------------------
// Array:
// ------------------------------
let numbers1 = [1, 2, 3]; // TypeScript infers `numbers` is an array of `number[]`


// The compiler's ability to infer types reduces the need for redundant type annotations while maintaining 
// type safety. You should rely on type inference when it's obvious, but use explicit types when the code 
// is complex or a specific contract is required.
