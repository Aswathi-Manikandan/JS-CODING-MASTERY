let obj = {
    xyz: 'aswathi',
    pqr: function () {
        console.log(this.xyz);
    }
};

const c = obj.pqr;

obj.pqr();
c();
// aswathi
// undefined

// Why?
// This question is about the JavaScript this keyword.

// 1. obj.pqr()
// obj.pqr();


// Here, the function is called using the object obj.

// So:
// - this refers to obj.
// - this.xyz means obj.xyz.
// - obj.xyz is 'aswathi'.
// Output: aswathi

// 2. c()
// const c = obj.pqr;
// c();


// Here, we assign the function to another variable.

// Now we are calling it independently, not through obj.

// In a regular JavaScript function call:
// - this does not refer to obj.
// - In strict mode, this is undefined.
// - In non-strict mode, this refers to the global object.
// In either case, this.xyz does not refer to obj.xyz, so the result is undefined (assuming no matching global xyz property).
// How to make both calls return 'aswathi'?
// Use bind():
// const c = obj.pqr.bind(obj);

// obj.pqr();
// c();


// Output:
// aswathi
// aswathi