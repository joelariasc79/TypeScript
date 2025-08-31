// ******************************************
// Modules
// ******************************************

// Modules are a modern and preferred way to organize code in TypeScript. 
// They allow you to define a self-contained block of code that can be imported and exported 
// to share functionality between files. This helps in avoiding naming conflicts and structuring your application.

// How they work: You use the export keyword to make variables, functions, 
// classes, or interfaces available to other files. You then use the import 
// keyword to bring those exported members into another file.

// Syntax:


// In file '05A_ModulesExport.ts'
export function add(a: number, b: number) {
  return a + b;
}

