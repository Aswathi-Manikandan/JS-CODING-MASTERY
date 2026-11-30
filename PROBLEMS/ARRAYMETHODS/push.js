// What is push()?
// push() is a JavaScript array method used to add one or more elements to the end of an existing array.

// It modifies the original array and returns the new length of that array.

// Syntax
// array.push(element1, element2, ...);

//1. Add all numbers from another array to the end of an existing array.
let numbers1 = [10, 20, 30];
let extra1 = [40, 50];
let out = numbers1.push(...extra1)
console.log(numbers1);

