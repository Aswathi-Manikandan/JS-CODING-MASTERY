const arr = [10, 12, 18, 6, 4]
function func(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] + arr[i + 1] === 30) {
            return [arr[i], arr[i + 1]]
        }
    }
}
console.log(func(arr));
