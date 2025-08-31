// TypeScript Omit

// Omit is a built-in TypeScript utility type that constructs a new type by taking 
// an existing type and removing a specified set of properties from it. It's the opposite 
// of the Pick utility type, which creates a new type by selecting a subset of properties.

// The Omit utility is particularly useful for creating specialized versions of a base type 
// without duplicating code. This helps to enforce type safety and makes your codebase more maintainable.

// How to Use Omit

// The syntax for Omit is Omit<Type, Keys>, where:
// Type is the original type you want to modify.
// Keys is a union of string literals representing the properties you want to remove.

// Example:
// Imagine you have a User interface that includes a sensitive property like a password. 
// You can use Omit to create a new PublicUser type that excludes this property, making it safe to use when sending data to the frontend or an API.


interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  isAdmin: boolean;
}

// Create a new type that excludes the 'passwordHash' property
type PublicUser = Omit<User, 'passwordHash'>;

const safeUser: PublicUser = {
  id: 1,
  name: "Jane Doe",
  email: "jane.doe@example.com",
  isAdmin: false,
  // Attempting to add 'passwordHash' here would result in a TypeScript error.
};

// Use Cases for Omit

// Data Sanitization: Removing sensitive or internal properties (like password or internalId) 
// before sending data over a network.

// Form Handling: Creating a type for a form that omits properties that are auto-generated 
// by the backend (e.g., id, createdAt).

// Component Props: In frameworks like React, Omit can be used to define a component's 
// props by excluding certain properties from a larger type.

// Code Maintainability: It allows you to have a single source of truth for your data model, 
// but then create purpose-specific types for different parts of your application without duplicating code.