let name = "aswathi manikandan"
console.log(name()); //name is not a function


function abc(xyz) {

}
function xyz(a, b = 0, c) {

}
function prq(a = 0, b, c) {

}
console.log(abc.length);//1
console.log(xyz.length);//1
console.log(prq.length);//0

// Let's understand why. This question is about the JavaScript function length property.
// Rule to remember
// functionName.length returns the number of parameters before the first parameter that has a default value.

// Parameters with default values and all parameters after them are not counted.
// 1. abc.length
// function abc(xyz) {

// }
// console.log(abc.length);


// - Total parameters: 1
// - No default parameters.
// Output: 1
// 2. xyz.length
// function xyz(a, b = 0, c) {

// }
// console.log(xyz.length);


// - a → counted (1)
// - b = 0 → not counted (default value)
// - c → not counted (comes after default parameter)
// Output: 1
// 3. prq.length
// function prq(a = 0, b, c) {

// }
// console.log(prq.length);


// - a = 0 → not counted (default value)
// - b → not counted
// - c → not counted
// Output: 0

// Interview tip: The .length property counts parameters only until the first default parameter.
// Rest parameters are also excluded.