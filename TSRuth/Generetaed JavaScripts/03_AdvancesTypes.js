// ******************************************
// Typescript Advances Types
// ******************************************

// Some of the most useful advanced types in TypeScript are Union Types, Intersection Types, Type Guards, and Discriminated Unions. These concepts allow you to build more flexible and type-safe applications by creating types from a combination of existing types.


// ******************************************
// 1. Union Types
// ******************************************

// Union types allow a variable to hold a value that can be one of several different types. 
// You define a union type using the | (pipe) operator. This is useful for functions or variables that can accept 
// a range of input types.


// `Result` can be either a string or a number

function displayResult(result) {
    if (typeof result === "string") {
        console.log("The result is a message: ".concat(result.toUpperCase()));
    }
    else {
        console.log("The result is a value: ".concat(result));
    }
}
var resultStr = "hola";
console.log("displayResult(resultStr): " + displayResult(resultStr));
var resultNum = 5;
console.log("displayResult(resultNum):" + displayResult(resultNum));


// ******************************************
// Recordatorio de como se debe agregar una variable a un texto en vez de concatenar
// ******************************************
// Puedes crear texto de 3 maneras:

var tex1 = "hola";
var tex2 = 'hola';
var tex3 = "hola";
// Las dos siguiente lineas son equivalents:
console.log("The result is a message: ".concat(tex1)); // Recommended: this is safer
// ${tex1} is a reference to the variable tex1
console.log("The result is a message: " + tex1); // this let you hack you code


// ******************************************
// 2. Intersection Types
// ******************************************

// Intersection types combine multiple types into a single type. The new type will have all the properties 
// of all the combined types. You create an intersection type using the & operator.

var myProfile = {
    name: "Alex",
    age: 30,
};

console.log("myProfile: ", myProfile);

// ******************************************
// 3. Type Guards
// ******************************************

// A type guard is a conditional check that narrows down the type of a variable within a certain code block. 
// This is especially important when working with union types to access type-specific properties safely. 
// Common type guards include typeof, instanceof, and custom user-defined type guards.

function isString(value) {
    return typeof value === "string";
}
function processValue(value) {
    if (isString(value)) {
        // TypeScript knows `value` is a string here
        console.log(value.length);
    }
    else {
        // `value` must be a number
        console.log(value);
    }
}
console.log("processValue(value: string) : " + processValue("hola")); // 4
console.log("processValue(value: number) : " + processValue(5));


// ******************************************
// 4. Discriminated Unions
// ******************************************

// A discriminated union is a powerful pattern for creating a type-safe union of objects. 
// Each object in the union has a single, common property (the "discriminant") with a literal type. 
// TypeScript can then use this property in a switch statement or if/else chain to narrow the type of the object.


function getArea(shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * Math.pow(shape.radius, 2); // * es multiplicacion y ** es potencia. PI= 3.14159..., 3.1416
        case "square":
            return Math.pow(shape.side, 2); // side ** 2 = side * side -> side ** 3 = side * side * side
        case "triangle":
            return (shape.base * shape.height) / 2;
    }
}
var circuloType = {
    kind: "circle",
    radius: 8
};
console.log("getArea(shape: Shape): ", getArea(circuloType));
