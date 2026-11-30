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