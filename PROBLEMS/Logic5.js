// seperate nmbers and characters from an array
let arr = [10, 'A', 'C', 11, 5];

function sep(arr) {
    let num = [];
    let ch = [];

    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === 'number') {
            num.push(arr[i]);
        } else {
            ch.push(arr[i]);
        }
    }

    return [num, ch];
}

let [numbers, characters] = sep(arr);

console.log(numbers);
console.log(characters);


function func() {
    return;
    { name: 'aswathi' }
}
console.log(func()); //undefined
//return; means the function returns nothing (undefined).
//The object { name: 'aswathi' } is never returned.

function func1() {
    return { name: 'aswathi' }
}
console.log(func1());
//{ name: 'aswathi' }

function func2() {
    return (
        { name: 'aswathi' }
    )
}
console.log(func2()); //{ name: 'aswathi' }

console.log(100 + 100 + '8' + 20); //200820

console.log(100 - 100 - '8' - 20); //-28

let abc = 100
if (function xyz() { }) {
    abc = abc - typeof (xyz)
}
console.log(abc);
//NaN

function abc() {

}
console.log(typeof (abc));//function

