"use strict";
async function multiply(a, b) {
    return a * b;
}
async function add(a, b) {
    return a + b;
}
multiply(5, 6).then(result => {
    console.log('Mul result is:', result);
}).catch(error => {
    console.error('Error in multiplication:', error);
});
async function main() {
    try {
        const mulResult = await multiply(4, 5);
        console.log(`Multiplication Result: ${mulResult}`);
        const additionResult = await add(10, 20);
        console.log(`result of additioon : ${additionResult}`);
    }
    catch (error) {
        console.error('Error occurred:', error);
    }
}
let result = main();
console.log(result);
//# sourceMappingURL=asyncAwaitEx.js.map