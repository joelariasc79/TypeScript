// ******************************************
// Interface
// ******************************************

// Una interface es una forma de definir un "contrato" para un objeto. Describe la forma que debe tener un objeto, 
// especificando las propiedades y los métodos que debe contener.

// Extensión (extends): Las interfaces se pueden extender entre sí, lo que permite heredar y combinar múltiples interfaces.

// Implementación (implements): Las interfaces pueden ser implementadas por clases, lo que obliga a la clase a cumplir con el 
// contrato definido por la interfaz.

// Declaraciones Múltiples (Merging): Si declaras dos interfaces con el mismo nombre, TypeScript las fusionará en una sola. 
// Esto es útil cuando se trabaja con librerías o se añaden nuevas propiedades a interfaces existentes.


interface UsuarioInterface {
  nombre: string;
  email: string;
}

interface AdminInterface extends UsuarioInterface {
  permisos: string[];
}

const adminInterface: AdminInterface = {
  nombre: "Carlos",
  email: "carlos@ejemplo.com",
  permisos: ["lectura", "escritura"]
};

console.log("adminInterface: ", adminInterface);