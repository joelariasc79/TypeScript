// ******************************************
// 1. Strings
// ******************************************

// Strings are used to store and manipulate text. They have many built-in methods for tasks like searching, 
// replacing, extracting parts, and changing case.

// String Methods:
// length: A property that returns the length of the string.
// toUpperCase(): Converts the string to uppercase.
// toLowerCase(): Converts the string to lowercase.
// substring(start, end): Extracts a portion of the string.
// indexOf(substring): Returns the index of the first occurrence of a specified value, or -1 if not found.
// replace(searchValue, replaceValue): Searches for a value and replaces it.
// split(separator): Splits a string into an array of substrings.


let myString: string = "Hello, World!";
console.log(myString.length); // 13
console.log(myString.toUpperCase()); // HELLO, WORLD!
console.log(myString.indexOf("World")); // 7
console.log(myString.replace("World", "Ruth")); // Hello, Ruth!
let splitted: string[]  = myString.split(",");
console.log(splitted); // [ Hello, World!"]
console.log(splitted[0]);  // Hello!
console.log(splitted[1]);  // World!

let fileLine: string = "joel,45";
let fistComma: number = fileLine.indexOf(","); 4
let ultimaPosicion: number = fileLine.length; // length = 7
let age:string = fileLine.substring(fistComma+1, ultimaPosicion); // 45 - obtiene todos los caracteres desde la posicion 5 hasta la posicion 6
// let age:string = fileLine.substring(5, 7); esto incluye los characteres: 5,6
// let age:string = fileLine.substring(5, 8); esto incluye los characteres: 5,6, 7
// let age:string = fileLine.substring(5, 9); esto incluye los characteres: 5,6,7,8 
// let age:string = fileLine.substring(6, 9); esto incluye los characteres: 6,7,8
// let age:string = fileLine.substring(6, 7); esto incluye los characteres: 6
// let age:string = fileLine.substring(6, 6); esto incluye los characteres:

// incluye la posicion, hasta la ultima posicion - 1

// ******************************************
// 2. Numbers
// ******************************************


// Numbers are used for arithmetic operations. TypeScript has a single number type for both integers and floating-point numbers.

// Numbers Methods:
// toFixed(digits): Formats a number using fixed-point notation.
// toPrecision(precision): Formats a number to a specified length.
// toString(): Converts a number to a string.

let myNumber: number = 3.14159;
console.log(myNumber.toFixed(2)); // "3.14"
console.log(myNumber.toFixed(4)); // "3.1416"
console.log(myNumber.toString()); // "3.14159"


// ******************************************
// 3. Arrays
// ******************************************

// Arrays are a collection of ordered elements. TypeScript arrays are typed, meaning they can only contain 
// elements of a specific type (e.g., number[] or string[]).


// Arrays Methods:
// push(item): Adds an item to the end of an array.
// pop(): Removes the last item from an array.
// shift(): Removes the first item from an array.
// unshift(item): Adds a new item to the beginning of an array.

// map(): Creates a new array by applying a function to every element.
// filter(): Creates a new array containing only the elements that pass a test.
// forEach(): Executes a provided function once for each array element.
// reduce(): 


let fruits: string[] = ["apple", "banana"];
fruits.push("orange");
console.log(fruits); // ["apple", "banana", "orange"]
fruits.pop();
console.log(fruits); // ["apple", "banana"]
fruits.push("orange");
console.log(fruits); // ["apple", "banana", "orange"]
fruits.shift();
console.log(fruits); // ["banana", "orange"]
fruits.unshift("apple");
console.log(fruits); // ["apple", "banana", "orange"]


// let numbers2: number[] = [1, 2, 3];
// let doubled = numbers2.map(n => n * 2);
// console.log(doubled); // [2, 4, 6]