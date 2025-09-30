// Abstract classes in TypeScript are classes that cannot be instantiated on their own. Instead, they serve as blueprints for other classes, defining a contract that inheriting classes must follow. You can't create an object directly from an abstract class, but you can extend it to create concrete classes that provide implementations for the abstract members.

// Key Concepts of Abstract Classes

// Cannot be Instantiated: You cannot use new with an abstract class. The statement new AbstractClass() will result in a compile-time error.

// Blueprint for Inheritance: An abstract class defines a common structure and behavior for a group of related subclasses. This is useful for building a consistent hierarchy of objects.

// Abstract Members: An abstract class can have abstract methods and abstract properties. These members don't have an implementation in the abstract class itself; they only declare a signature.

// Abstract Method: A method signature without a body. Subclasses must implement this method.

// Abstract Property: A property declared without an initial value. Subclasses must define this property.

// Concrete Members: An abstract class can also have regular (concrete) methods and properties with full implementations. These members are inherited and can be used directly by the subclasses.

// Syntax and Example

// To create an abstract class, use the abstract keyword before the class declaration. Similarly, use the abstract keyword for any abstract methods or properties within it.

// Here's an example of an abstract Animal class with a concrete method and an abstract method.

// TypeScript
// // Define an abstract base class
// abstract class Animal {
//   // A concrete property that all animals have
//   name: string;

//   // A concrete method with an implementation
//   constructor(name: string) {
//     this.name = name;
//   }

//   // A concrete method that can be called by subclasses
//   walk(): void {
//     console.log(`${this.name} is walking.`);
//   }

//   // An abstract method that subclasses must implement
//   abstract makeSound(): void;
// }

// // You cannot create an instance of an abstract class.
// // const myAnimal = new Animal('Buddy'); // This would cause an error.

// // Create a concrete subclass
// class Dog extends Animal {
//   constructor(name: string) {
//     super(name);
//   }

//   // Implement the abstract method from the base class
//   makeSound(): void {
//     console.log(`${this.name} barks.`);
//   }
// }

// // Create another concrete subclass
// class Cat extends Animal {
//   constructor(name: string) {
//     super(name);
//   }

//   // Implement the abstract method
//   makeSound(): void {
//     console.log(`${this.name} meows.`);
//   }
// }

// // Now you can create instances of the concrete subclasses
// const buddy = new Dog('Buddy');
// buddy.walk(); // Buddy is walking.
// buddy.makeSound(); // Buddy barks.

// const mittens = new Cat('Mittens');
// mittens.walk(); // Mittens is walking.
// mittens.makeSound(); // Mittens meows.
// In this example, the Animal class forces any subclass to implement the makeSound() method. 
// This ensures that all Animal subclasses will have a way to make a sound, even though the base class 
// doesn't know what that sound will be. This principle is a key part of object-oriented design, 
// helping you define a consistent interface across related objects while allowing for unique, specific behaviors.