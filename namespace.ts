
// ******************************************
// Namespaces
// ******************************************

// Namespaces in TypeScript are a way to organize code into logical groups, preventing 
// global scope pollution and naming conflicts. They are particularly useful for 
// structuring a large codebase and are an older alternative to modern ES6 modules.

// Key Features of Namespaces:

// Encapsulation: Namespaces allow you to encapsulate code, including classes, interfaces, 
// functions, and variables, within a single named container. This makes it easier to manage and maintain the code.

// Preventing Naming Conflicts: By placing code inside a namespace, you prevent its names 
// from clashing with identifiers in the global scope or other namespaces.

// Declaration: You declare a namespace using the namespace keyword, followed by 
// the name of the namespace.

// How to Use Namespaces

// Declaration: Define the namespace and its contents.


namespace MyCompany {
  export interface Employee {
    name: string;
  }

  export class Department1 {
    constructor(public name: string) {}
  }
}

// The export keyword is used to make the Employee interface and Department class accessible 
// outside the MyCompany namespace.

// Accessing Members: To use a member of a namespace, you access it using the dot notation.

// TypeScript
let accounting = new MyCompany.Department1("Accounting");
let employee: MyCompany.Employee = { name: "Alice" };



// Splitting Across Files: A single namespace can be split across multiple files. This is useful for 
// large applications where you want to logically separate different parts of the code.

// File 1 (MyCompany.ts):


namespace MyCompany {
  export interface Employee {
    name: string;
  }
}

// File 2 (MyCompany.ts):

/// <reference path="MyCompany.ts" />

namespace MyCompany {
  export class Department2 {
    constructor(public name: string) {}
  }
}


// The /// <reference> directive is a special comment that tells the TypeScript compiler to include 
// another file during compilation.


// -------------------------------------------------------------
// Namespaces vs. ES6 Modules
// -------------------------------------------------------------

// While namespaces are still valid, the modern and recommended approach for organizing code in 
// TypeScript is to use ES6 modules (import/export).

// Modules: Modules are files that are executed within their own scope. Variables, functions, and 
// classes declared in a module are not available in the global scope unless explicitly exported.

// Namespaces: Namespaces are added to the global scope by default, unless you compile with the 
// --module flag. They are better suited for older codebases or when you are not using a module loader.

// In modern TypeScript development, you should favor using import and export for code organization. 
// Namespaces are a good tool to know, especially when working with legacy code or libraries that use them.



// ***********************************************************************
// Difference between java/.net Namespaces and typescript namespaces?
// ***********************************************************************

// There are significant differences between Java/.NET namespaces and TypeScript namespaces due to their underlying design philosophies and intended use.

// -------------------------------------------------------------
// Java/.NET Namespaces (Logical Containers)
// -------------------------------------------------------------

// Java packages and .NET namespaces are primarily used as logical containers to organize classes and prevent 
// naming conflicts. They are a core part of the language and directly map to file system directories.

// Core Purpose: Code organization. They are used to group related classes and interfaces into a single unit.

// Encapsulation: They provide a form of encapsulation. Access modifiers like public or private (in C#) 
// and default access (package-private in Java) control visibility within and outside the namespace.

// File-to-Directory Mapping: The namespace structure mirrors the directory structure of the project. 
// For example, com.mycompany.app in Java corresponds to com/mycompany/app/ folders.

// Compilation: The compiler enforces the namespace rules and ensures that references to classes in 
// other namespaces are correctly resolved.


// -------------------------------------------------------------
// TypeScript Namespaces (Internal Modules)
// -------------------------------------------------------------

// TypeScript namespaces are an older feature primarily designed to organize code in a single global 
// namespace to prevent collisions. They are a way to create an internal module for structuring code, especially 
// when you are not using external modules (like with Node.js or ES6 modules).

// Core Purpose: To group code and avoid naming conflicts in a global context.

// Encapsulation: They provide a way to scope code, but they are not as robust as Java/.NET namespaces. 
// All members inside a namespace are only visible externally if they are explicitly exported using the export keyword.

// Compilation: At compilation, a TypeScript namespace becomes a single JavaScript object in the global scope.

// Modern Usage: With the widespread adoption of ES6 modules (using import and export), TypeScript namespaces 
// have become largely outdated. The community now highly recommends using modules over namespaces for new projects.

// Feature	        Java/.NET Namespaces	                            TypeScript Namespaces
// Primary Use	    Logical code organization	                        Internal code organization in global scope
// Modern Status	  Standard practice, essential	                    Legacy; replaced by ES6 Modules
// File Mapping	    Directly maps to directory structure	            Can be spread across multiple files
// Output	          Compiles to a structured bytecode or assembly	    Compiles to a single global JavaScript object
// Key Benefit	    Prevents naming conflicts across projects	        Prevents naming conflicts within a single global file

