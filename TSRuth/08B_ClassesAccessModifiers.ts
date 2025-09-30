// ******************************************
// 8B. Classes And  Access Modifiers
// ******************************************

// In TypeScript, access modifiers are keywords that set the accessibility of properties and methods within classes. 
// They help in implementing the concept of encapsulation, which is a fundamental principle of 
// Object-Oriented Programming (OOP).


// 1. public

// The default access modifier. If you don't explicitly specify an access modifier, it is assumed to be public.
// Members declared as public are accessible from anywhere: inside the class, from instances of the class, and from derived classes.


class Animal {
  public name: string; 

  constructor(n: string) {
    this.name = n;
  }

  public move(distance: number) {
    console.log(`${this.name} moved ${distance} m.`);
  }
}

let cat = new Animal("Whiskers");
console.log(cat.name); // Whiskers. 
cat.move(10);          // Whiskers moved 10 m.


// 2. private

// Members declared as private are only accessible from within the class where they are defined.
// They are not accessible from outside the class instance or from subclasses.


class BankAccount {
// no tiene constructor porque ya se inicializo el atributo
// si no se inicializa el atributo, a fuerzas debes creaer un contructor que inicializa los valores de los atributos.
// Se puede inicializar el atributo, y tener un constructor, pero no tiene mucho sentido tener ambos.
  private _balance: number = 0;

  // si no tiene access modifier, entonces se interpreta que es public
  deposit(amount: number) {
    this._balance += amount;
  }

  getBalance(): number {
    return this._balance; // Accessible inside the class
  }
}

let account = new BankAccount();
account.deposit(100);
console.log(account.getBalance()); // Accessible via public method
// account._balance; // ❌ Error: Property '_balance' is private and only accessible within class 'BankAccount'.



// 3. protected

// Members declared as protected are accessible from within the class itself and from subclasses 
// (derived classes) that inherit from that class.
// They are not accessible from outside the class or outside any derived class instance.


class Person {
  protected id: number;

  constructor(id: number) {
    this.id = id;
  }
}

class Employee extends Person {
  private employeeName: string;

  constructor(id: number, name: string) {
    super(id);
    this.employeeName = name;
  }

  getIdInfo() {
    return `Employee ID is: ${this.id}`; // ✅ Accessible in the subclass
  }
}

let emp = new Employee(101, "Alice");
console.log(emp.getIdInfo()); 
// emp.id; // ❌ Error: Property 'id' is protected and only accessible within class 'Person' and its subclasses.


// Summary Table

// Modifier	   Accessible Within Class	    Accessible by Instance	    Accessible by Subclass
// public	            ✅ Yes	                    ✅ Yes	                    ✅ Yes
// private	            ✅ Yes	                    ❌ No	                    ❌ No
// protected	        ✅ Yes	                    ❌ No	                    ✅ Yes
// Constructor Shorthand


// TypeScript also allows for a convenient shorthand to declare and initialize class properties 
// directly in the constructor by adding an access modifier to a constructor parameter.


class Car {
  // TypeScript automatically creates a 'public brand' property and assigns the 'b' argument to it.
  constructor(public brand: string, private year: number) {
    // No need for 'this.brand = brand;' or 'this.year = year;'
  }
  
  getYear() {
    return this.year; 
  }
}

let myCar = new Car("Toyota", 2020);
console.log(myCar.brand); // Accessible (public)
// myCar.year; // ❌ Error (private)