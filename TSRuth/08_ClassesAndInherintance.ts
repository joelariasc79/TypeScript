// ******************************************
// 3. Clases y herencia
// ******************************************

// Las clases en TypeScript son una de las características principales de la programación orientada a objetos (POO). 
// Son plantillas para crear objetos y encapsulan datos y funcionalidad en una sola unidad. La herencia es un mecanismo que permite que una clase herede propiedades y métodos de otra clase.


// ******************************************
// Clases
// ******************************************

// Las clases se definen con la palabra clave class. Pueden tener:

// Propiedades: Variables que contienen el estado del objeto. Puedes usar modificadores de acceso 
// (public, private, protected) para controlar su visibilidad.

// Métodos: Funciones que definen el comportamiento del objeto.

// Constructor: Un método especial que se llama automáticamente cuando se crea una nueva instancia de la clase (new).


class Persona {
  // Propiedades con modificadores de acceso
  private nombre: string;
  protected edad: number;

  // Constructor
  constructor(nombre: string, edad: number) {
    this.nombre = nombre;
    this.edad = edad;
  }

  // Método público
  public presentarse(): string {
    return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
  }
}

// Crear una instancia de la clase
const persona1 = new Persona("Ana", 30);
console.log(persona1.presentarse()); // Salida: "Hola, mi nombre es Ana y tengo 30 años."

// ******************************************
// Herencia
// ******************************************

// La herencia permite crear una nueva clase (la clase hija o subclase) que extiende una clase existente 
// (la clase padre o superclase). La clase hija hereda todas las propiedades y métodos públicos y protegidos del padre.

// Se usa la palabra clave extends para la herencia y super() en el constructor de la clase hija para 
// llamar al constructor del padre.


// Clase Hija
class Empleado extends Persona {
  private puesto: string;

  constructor(nombre: string, edad: number, puesto: string) {
    // Llama al constructor de la clase padre (Persona)
    super(nombre, edad);
    this.puesto = puesto;
  }

  // Sobrescribe un método del padre
  public presentarse(): string {
    // Llama al método del padre para reutilizar su lógica
    return `${super.presentarse()} Soy un ${this.puesto}.`;
  }
}

const empleado1 = new Empleado("Carlos", 45, "Gerente");
console.log(empleado1.presentarse()); // Salida: "Hola, mi nombre es Carlos y tengo 45 años. Soy un Gerente."