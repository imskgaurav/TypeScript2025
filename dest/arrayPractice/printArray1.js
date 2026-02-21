"use strict";
const num = [1, 2, 3, 4, 5];
const numArr2 = [];
console.log(num);
numArr2.forEach((n) => {
    console.log("Val :" + n);
});
num.push(6);
console.log("After push: " + num);
num.pop();
console.log("After pop: " + num);
let shiftNum = num.shift();
console.log("After shift: " + num);
console.log("Shifted element: " + shiftNum);
let myFruits = ["Apple", "Banana", "Orange", "kiwi"];
let fruitArr = Array(3);
fruitArr = ["Mango", "Pineapple", "Grapes"];
console.log("Fruits: " + myFruits);
console.log("Fruit Array: " + fruitArr);
myFruits.unshift("Strawberry");
console.log("After unshift: " + myFruits);
let allFruits = myFruits.concat(fruitArr);
console.log("All fruits: " + allFruits);
//# sourceMappingURL=printArray1.js.map