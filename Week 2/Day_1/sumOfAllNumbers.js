// This program calculates the sum of all numbers in an array

let numbers = [11, 22, 33, 44, 55];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

console.log("Total Sum:", sum);
