// typescript: discriminatory types

// A discriminating union (or discriminated union) is a powerful TypeScript pattern that combines two concepts:

// 1. A union type that consists of multiple types.
// 2. A common, literal property (the discriminant) that is present in each type within the union.

// This pattern allows TypeScript to precisely determine which specific type you are working with inside a 
// conditional block (like a switch statement or if/else if chain). It helps you write type-safe code without 
// needing to use general type guards like typeof or instanceof.

// How it Works
// The discriminant is a property with a literal string or number type. When you check the value of this property, TypeScript knows exactly which type you have.

// Example: A Shape Union

// Let's say you have different shapes. The kind property serves as the discriminant.


// 1. Define the types with a common discriminant property ('kind')

interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

interface Triangle {
  kind: "triangle";
  base: number;
  height: number;
}

// 2. Create the union type
type Shape = Circle | Square | Triangle;

// 3. Use the discriminant to narrow the type
function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      // TypeScript knows `shape` is a Circle here,
      // and has access to `shape.radius`
      return Math.PI * shape.radius ** 2;
    case "square":
      // TypeScript knows `shape` is a Square here
      return shape.sideLength ** 2;
    case "triangle":
      // TypeScript knows `shape` is a Triangle here
      return 0.5 * shape.base * shape.height;
  }
}

// In the getArea function, as soon as you check the value of shape.kind within each case, 
// TypeScript narrows the type of the shape variable to the correct interface. This prevents 
// you from trying to access shape.radius on a Square, which would be an error.