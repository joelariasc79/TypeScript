// ******************************************
// 8A. Clases y herencia
// ******************************************

// Las clases en TypeScript son una de las características principales de la programación orientada a objetos (POO). 
// Son plantillas para crear objetos y encapsulan datos y funcionalidad en una sola unidad. 
// La herencia es un mecanismo que permite que una clase herede propiedades y métodos de otra clase.


// ******************************************
// Clases
// ******************************************

// Las clases se definen con la palabra clave class. Pueden tener:

// Propiedades: Variables que contienen el estado del objeto. 

// Puedes usar modificadores de acceso: 
// (public, private, protected) para controlar su visibilidad.

// Modifier	  Access Level	                    Description
// public	    Anywhere (Default)	              The member is accessible from anywhere, inside the class, by instances(object), and by derived classes.
// private	  Inside the Class Only	            The member is only accessible from within the class where it is defined. Not accessible(object) by instances or child(Subclasses) classes.
// protected	Inside the Class and Subclasses	  The member is accessible from within the class itself and within any derived (child) classes. Not accessible by instances(object).



// Métodos: Funciones que definen el comportamiento del objeto.

// Constructor: Un método especial que se llama automáticamente cuando se crea una nueva instancia de la clase (new).

// Encapsulamiento: convencion para disenar una clas:
// Los atributos solo pueden ser private o protected
// Los atributos se deben modificar a traves the un metodo publico setObject();
// Los atributos se deben extraer a traves the un metodo publico getObject();

class Persona {

  // Propiedades con modificadores de acceso
  protected nombre: string; // este atributo no se va a heredar a sus hijos porque es private, lo atributos y metodos privados no se heredan.
  protected edad: number; // este atributo se va a heredar a sus hijos porque es protected, lo atributos y metodos protegidos y publicos se heredan.

  // Constructor
  constructor(nombre: string, edad: number) {
    this.nombre = nombre;
    this.edad = edad;
  }

  public setNombre(nombre: string): void {
    this.nombre = nombre;
  }

  public getNombre(): string {
    return this.nombre;
  }

  // Método público
  public presentarse(): string {
    return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
  }

  public amigo(): string {
    return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
  }
}

// Crear una instancia(objeto) de la clase
const persona0 = new Persona('Ana', 30);
console.log(persona0.presentarse()); // Salida: "Hola, mi nombre es Ana y tengo 30 años."

const hello: string = "Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años."
console.log(hello); // Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.
console.log(`${hello}, si como no`)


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

  // Overwritting: Sobrescribe un método del padre
  // Para que sea un metodo overwritted tiene que tener lo mismo parametros en el mismo orden y el typo de dato del resultado es el mismo
  public presentarse(): string {
    // Llama al método del padre para reutilizar su lógica
    // super se usa en este caso porque hay un metodo presentarse() en el padre y un metodo
    // presentarse() en el hijo, y se usa super.presentarse() para invocar el metodo del padre, y no del hijo ni del espiritu santo
    return `${super.presentarse()} Soy un ${this.puesto}.`;
  }

  public presentarse1(): string {
    // En este caso el metodo amigo() esta definido en el padre, y como es public lo hereda el hijo, 
    // y como no hay un metodo con el mismo nombre en el hijo y el padre: "amigo()"". No importa si usas this.amigo() or super.amigo()
    return `${this.amigo()} Soy un ${this.puesto}.`;
  }
}


const person1 = new Persona("Carlos", 45);
console.log(person1.presentarse()); // Salida: Hola, mi nombre es Pedro y tengo 45 años.

const empleado1 = new Empleado("Carlos", 45, "Gerente");
console.log(empleado1.presentarse()); // Salida: "Hola, mi nombre es Carlos y tengo 45 años. Soy un Gerente."

