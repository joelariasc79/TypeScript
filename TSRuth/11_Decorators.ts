// // ******************************************
// // Decorators
// // ******************************************


// // Decorators are a special kind of declaration that can be attached to classes, methods, properties, 
// // or parameters. They are functions that modify or "decorate" the functionality of the code 
// // they are attached to. Decorators are a stage 3 proposal for JavaScript and are enabled in TypeScript.

// // How they work: Decorators provide a way to add metadata or change the behavior of a class member 
// // at design time. They are widely used in frameworks like Angular and in libraries for dependency injection or serialization.

// // Syntax:


// function logMethod(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
//   const originalMethod = descriptor.value;
//   descriptor.value = function(...args: any[]) {
//     console.log(`Calling method '${propertyKey}' with arguments: ${JSON.stringify(args)}`);
//     return originalMethod.apply(this, args);
//   };
// }

// class Example {
//   @logMethod
//   greet(message: string) {
//     return `Hello, ${message}`;
//   }
// }

// const ex = new Example();
// ex.greet("world");
// // Output:
// // Calling method 'greet' with arguments: ["world"]
// // "Hello, world"