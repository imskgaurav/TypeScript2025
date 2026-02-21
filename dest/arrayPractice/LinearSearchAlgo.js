"use strict";
function linearSrchAlgo(arr, target) {
    for (let k = 0; k < arr.length; k++) {
        if (arr[k] === target) {
            return k;
        }
    }
    return -1;
}
const exArr = [20, 40, 70, 90];
let tar = 40;
const res = linearSrchAlgo(exArr, tar);
console.log(res);
//# sourceMappingURL=LinearSearchAlgo.js.map