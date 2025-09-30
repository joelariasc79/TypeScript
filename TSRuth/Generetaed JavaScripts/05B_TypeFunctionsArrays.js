// ******************************************
// 3. Arrays
// ******************************************
// ******************************************
// A. forEach()
// ******************************************
// The forEach() method executes a provided function once for each array element. 
// It's great for side effects, such as logging or performing an action for each item, but it doesn't return a new array.
var numbersArr = [1, 2, 3, 4, 5];
numbersArr.forEach(function (num) {
    console.log(num * 2);
});
// Output:
// 2
// 4
// 6
// 8
// 10
// Unlike for loops, you can't stop or break a forEach() loop. It will always run through every single element.
// Other Useful Array Iteration Methods
// While forEach() is useful, other methods are better suited for specific tasks.
// Esto es lo mísmo que el forEach:
for (var _i = 0, numbersArr_1 = numbersArr; _i < numbersArr_1.length; _i++) {
    var num = numbersArr_1[_i];
    console.log(num * 2); // Output: 2, 4, 6, 8, 10
}
// ******************************************
// B. map()
// ******************************************
// The map() method creates a new array by calling a provided function on every element in the original array. 
// This is perfect for transforming data.
var numbersArr2 = [1, 2, 3, 4, 5];
var doubledNumbers = numbersArr2.map(function (num) { return num * 2; });
console.log(doubledNumbers);
// Output: [2, 4, 6, 8, 10]
// The key difference from forEach() is that map() returns a new array, leaving the original array unchanged.
// ******************************************
// C. filter()
// ******************************************
// The filter() method creates a new array containing only the elements that pass a test implemented by a provided function.
var numbersArr3 = [1, 2, 3, 4, 5];
var evenNumbers = numbersArr3.filter(function (num) { return num % 2 === 0; }); // ==== 0 significa que es igual a 0
// 1 / 2 = 0 -> 1%2 = 1  1->1, no porque num % 2 -> 1 % 2 -> 1 y eso es diferente de 0
// 2 / 2 = 1 -> 2%2 = 0  2->0, si porque num % 2 -> 2 % 2 -> 0 
// 3 / 2 = 1 -> 3%2 = 1  3->1, no porque num % 2 -> 3 % 2 -> 1 y eso es diferente de 0
// 4 / 2 = 2 -> 4%2 = 0  4->0, si porque num % 2 -> 4 % 2 -> 0 
// 5 / 2 = 2 -> 5%2 = 0  5->1, no porque num % 2 -> 5 % 2 -> 1 y eso es diferente de 0
// num / 2 ->  num % 2 -> 
console.log(evenNumbers);
// Output: [2, 4]
// Like map(), filter() also returns a new array and is non-destructive.
// ******************************************
// D. reduce()
// ******************************************
// The reduce() method executes a "reducer" function on each element of the array, resulting in a 
// single output value. It's often used to calculate a single value from an array, such as a sum or a total count.
var numbers = [1, 2, 3, 4, 5];
var sum = numbers.reduce(function (accumulator, currentNum) { return accumulator + currentNum; }, 0);
// accumulator = 0, currentNum = 1, accumulator + currentNum, 0 + 1 -> accumulator: 1
// accumulator = 1, currentNum = 2, accumulator + currentNum, 1 + 2 -> accumulator: 3
// accumulator = 3, currentNum = 3, accumulator + currentNum, 3 + 3 -> accumulator: 6
// accumulator = 6, currentNum = 4, accumulator + currentNum, 6 + 4 -> accumulator: 10
// accumulator = 10, currentNum = 5, accumulator + currentNum, 10 + 5 -> accumulator: 15 -> sum
console.log(sum);
// Output: 15
// The first argument of reduce() is the callback function, and the second is the initial value for the accumulator.
// ******************************************
// E. find()
// ******************************************
// The find() method returns the first element in the array that satisfies the provided testing function. 
// If no elements satisfy the test, it returns undefined.
var users = [{ name: 'Alice', lastName: 'Smith' }, { name: 'Bob', lastName: 'Perez' }, { name: 'Charlie', lastName: 'Hernandez' }];
var alice = users.find(function (user) { return user.name === 'Alice'; });
console.log(alice);
// Output: { name: 'Alice', lastName: 'Smith' } }
