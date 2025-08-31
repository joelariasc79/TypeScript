// ******************************************
// 1. Tipos de Objeto
// ******************************************
// Los tipos de objeto describen la forma de un objeto, especificando las propiedades y sus tipos. 
// Es la forma más fundamental de estructurar datos en TypeScript.
// clase: define la estrctura de los objetos de la clase user

var user;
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

var numbers = [1, 2, 3];
numbers.push(4); // agrega 4 al final del arreglo
numbers.push(5); // agrega 5 al final del arreglo
numbers.pop(); // elimina el ultimo elemento del arreglo, es decir 5
console.log("numbers: " + numbers);
var names1 = ["Bob", "Charlie"];
var names2 = ["Bob", "Charlie"]; // Array siginfica Arreglo
console.log("names1: " + names1);
console.log("names2: " + names2);

// ******************************************
// 3. Tuplas (Tuples)
// ******************************************

// Una tupla es un array con un número fijo de elementos, donde cada elemento puede tener un tipo diferente. 
// El orden y el tipo de los elementos son estrictamente definidos.
// En JavaScript las tuplas no existen, por lo que el compilador convierte la tupla en un arregla
var person;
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

var meses = ""; // Es mala practica porque le puedes asignar cualquier valor como "Juan" y solo deberia acceptar meses de anio

var Month;
(function (Month) {
    Month[Month["January"] = 0] = "January";
    Month[Month["February"] = 1] = "February";
    Month[Month["March"] = 2] = "March";
    Month[Month["April"] = 3] = "April"; // 3
    // etc
})(Month || (Month = {}));

var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right"; // 3
})(Direction || (Direction = {}));
var direction = Direction.Left;
console.log("direction: ", direction); // Salida: 2 porque esta en la posicion 2

// let direction1: Direction = Direction.juan; // Error porque juan no es un elemento valido en la enumeracion Direction
// Enum de cadena:

var Status;
(function (Status) {
    Status["Success"] = "SUCCESS";
    Status["Error"] = "ERROR";
})(Status || (Status = {}));
var currentStatus = Status.Success;
console.log("currentStatus: ", currentStatus); // Salida: "SUCCESS"
var kilogramo = 67;
console.log("Kilogram: " + kilogramo);

// Using the type alias
var myEmployee = {
    id: 101,
    name: "Jane Doe",
};
console.log("myEmployee: " + myEmployee);

// Using the type alias
var myEmployeeStr = {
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

var greeting = "Hello, world!"; // TypeScript infers `greeting` is a `string`
// greeting = 123; // Error: Type 'number' is not assignable to type 'string'

// ------------------------------
// Function Return Value:
// ------------------------------

function add1(a, b) {
    return a + b; // TypeScript infers the return type is `number`
}
// Este es un ejemplo en que no se infiere el valor de retorno

function add2(a, b) {
    return a + b;
}

// ------------------------------
// Array:
// ------------------------------

var numbers1 = [1, 2, 3]; // TypeScript infers `numbers` is an array of `number[]`
// The compiler's ability to infer types reduces the need for redundant type annotations while maintaining 
// type safety. You should rely on type inference when it's obvious, but use explicit types when the code 
// is complex or a specific contract is required.
