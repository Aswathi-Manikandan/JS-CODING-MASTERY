
let arr = [0, 1, 0, 3, 12];

function moveZeros(arr) {
    let j = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            j++;
        }
    }

    return arr;
}

console.log(moveZeros(arr));
// [1, 3, 12, 0, 0]
