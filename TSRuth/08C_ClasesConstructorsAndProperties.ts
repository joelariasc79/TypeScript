// <!-- La relación entre constructores y propiedades en TypeScript es fundamental para la inicialización de objetos y la encapsulación de datos.

// Aquí tienes un desglose de cómo funcionan, incluyendo la sintaxis abreviada (shorthand):

// 1. Constructores
// El constructor es un método especial dentro de una clase que se ejecuta automáticamente cuando se crea una nueva instancia de esa clase (usando la palabra clave new). Su propósito principal es inicializar las propiedades del objeto.

// TypeScript
// class Product {
//   name: string;
//   price: number;

//   // El constructor recibe argumentos y los asigna a las propiedades.
//   constructor(n: string, p: number) {
//     this.name = n;
//     this.price = p;
//   }
// }

// // Llama al constructor:
// const laptop = new Product("Laptop", 1200); 
// console.log(laptop.name); // 'Laptop'
// 2. Propiedades de Clase
// Las propiedades son variables que pertenecen a un objeto de una clase y definen su estado. Se declaran antes del constructor y, típicamente, se inicializan dentro de él.

// Declaración explícita (Tradicional)

// Este es el enfoque estándar:

// Declarar las propiedades en el cuerpo de la clase.

// Definir un constructor.

// Asignar los valores de los parámetros del constructor a las propiedades de la instancia usando this.

// TypeScript
// class Book {
//   // 1. Declaración de propiedades
//   title: string;
//   pages: number;

//   // 2. Definición del constructor
//   constructor(t: string, p: number) {
//     // 3. Asignación de valores
//     this.title = t;
//     this.pages = p;
//   }
// }
// 3. Shorthand (Sintaxis abreviada del Constructor)
// TypeScript ofrece una sintaxis concisa y poderosa para declarar propiedades y asignarlas al mismo tiempo, lo que se conoce como Parameter Properties o Constructor Shorthand.

// ¿Cómo funciona?

// Si antepones un modificador de acceso (public, private, o protected) a un parámetro del constructor:

// TypeScript declara automáticamente la propiedad de la clase con ese nombre y ese modificador de acceso.

// TypeScript asigna automáticamente el valor del argumento a esa nueva propiedad.

// Esto elimina la necesidad de declarar la propiedad en el cuerpo de la clase y de la asignación manual dentro del constructor, haciendo el código más limpio.

// TypeScript
// class Employee {
//   // Se crean *automáticamente* las propiedades 'id' y 'name'
//   // con los modificadores de acceso especificados.
//   constructor(private id: number, public name: string) {
//     // ¡El cuerpo del constructor puede estar vacío!
//   }
  
//   // Método para acceder a la propiedad privada:
//   getId(): number {
//     return this.id; 
//   }
// }

// const worker = new Employee(42, "Alice");
// console.log(worker.name);  // 'Alice' (Propiedad pública)
// // console.log(worker.id); // ❌ Error: 'id' es privada
// console.log(worker.getId()); // 42 (Acceso a través del método)
// Sintaxis	Resultado
// public prop: string	Declarada como pública y accesible en todas partes.
// private prop: number	Declarada como privada y solo accesible dentro de la clase.
// protected prop: boolean	Declarada como protegida y accesible dentro de la clase y sus subclases. -->