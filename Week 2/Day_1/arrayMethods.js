// Array Methods

let car = ["Bmw", "Mustang", "Civic"];

console.log("Array:", car);

// 1. push() - Add an element at the end
car.push("Audi");
console.log("After push():", car);

// 2. pop() - Remove the last element
car.pop();
console.log("After pop():", car);

// 3. shift() - Remove the first element
car.shift();
console.log("After shift():", car);

// 4. unshift() - Add an element at the beginning
car.unshift("Gtr");
console.log("After unshift():", car);

// 5. includes() - Check whether an element exists
console.log("Includes Mustang:", car.includes("Mustang"));

// 6. indexOf() - Find the position of an element
console.log("Index of Civic:", car.indexOf("Civic"));

// 7. join() - Convert array into a string
console.log("Joined Array:", car.join(", "));

// 8. reverse() - Reverse the array
car.reverse();
console.log("After reverse():", car);

// 9. sort() - Sort the array alphabetically
car.sort();
console.log("After sort():", car);
