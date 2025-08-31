// ******************************************
// String, Number y Boolean
// ******************************************

// string: Representa datos de texto.
let apellido = "Campanero"; // TypeScript tambien acepta instrucciones en JavaSCript

let nombre: string = "Juan";
// let nombre = 23 // Error porque solo se le puede asigan un texto
console.log("nombre: " + nombre);


// number: Representa números, ya sean enteros o de punto flotante.
let edad: number = 30;
let precio: number = 19.99;
console.log("edad: " + edad);
console.log("precio: " + precio);

// boolean: Representa un valor lógico de true o false.
let esActivo: boolean = true;
console.log("esActivo: " + esActivo);



// ******************************************
// any y unknown
// ******************************************

// any: Deshabilita la verificación de tipos de TypeScript. Con any, puedes asignarle cualquier valor y 
// realizar cualquier operación sin errores del compilador. Es útil para migrar proyectos de JavaScript o 
// trabajar con librerías de terceros que no tienen tipado.

let dato: any = 10;
console.log("dato: " + dato);
let longitud1: number = dato.length; 
console.log("longitud1: " + longitud1);

dato = "hola"; // No hay error
console.log("dato: " + dato);

let longitud: number = dato.length; // No hay error, aunque dato es un número
// length: tamnao del texto
console.log("longitud: " + longitud);



// unknown: Es una alternativa más segura a any. unknown permite asignarle cualquier valor, pero te 
// obliga a verificar el tipo de dato antes de realizar operaciones sobre él. Esto previene errores en tiempo de ejecución.

let valor: unknown = "hola";
if (typeof valor === 'string') { // let longitud: number = valor.length; // Error: No se puede acceder a 'length' sin verificar el tipo
  let longitud: number = valor.length; // Ahora es seguro
}

console.log("valor: " + valor);
console.log("longitud: " + longitud);





// ******************************************
// void y never
// ******************************************

// void: Se usa para indicar que una función no devuelve ningún valor.
function returnNumber(): number {
  return 1;
}
console.log("returnNumber(): " + returnNumber());

// void: Se usa para indicar que una función no devuelve ningún valor.
function saludar(): void {
  console.log("Hola!");
}
saludar();

// never: Representa un tipo de valor que nunca se produce. Se utiliza en funciones que lanzan una excepción o en 
// bucles infinitos, ya que la función nunca terminará su ejecución de forma normal.

function error(mensaje: string): never {
  throw new Error(mensaje);
}

error("Error Ruth");

