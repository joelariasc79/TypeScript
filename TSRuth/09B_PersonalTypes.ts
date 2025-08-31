// ******************************************
// Type
// ******************************************

// Un type es un alias que crea un nuevo nombre para un tipo existente. 
// Es más versátil que interface porque puede describir no solo la forma de un objeto, 
// sino también tipos primitivos, uniones, tuplas y más.


// Flexibilidad: Se puede usar para definir cualquier tipo:
//      Alias para tipos primitivos (type ID = number;).
//      Tipos de unión (type Estado = 'activo' | 'inactivo';).
//      Tuplas.

// Intersección (&): Se pueden combinar tipos usando el operador &.

// No se puede implementar ni extender directamente: Los tipos no pueden ser implementados por clases ni extendidos de la 
// misma manera que las interfaces. Para herencia, se usa la intersección.


type ID = number;
type Estado = 'activo' | 'inactivo';

type UsuarioType = {
  nombre: string;
  email: string;
};

type AdminType = UsuarioType & {
  permisos: string[];
};

const adminType: AdminType = {
  nombre: "Ana",
  email: "ana@ejemplo.com",
  permisos: ["lectura", "escritura"]
};

console.log("adminType: ", adminType);
