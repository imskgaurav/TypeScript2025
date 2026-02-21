"use strict";
let exArr1 = [20, 40, 70, 90];
let exTarget1 = 110;
let left = 0;
let right = exArr1.length - 1;
let found = false;
while (left < right) {
    let currentSum = exArr1[left] + exArr1[right];
    if (currentSum === exTarget1) {
        console.log(`Pair found: ${exArr1[left]}, ${exArr1[right]}`);
        found = true;
        break;
    }
    else if (currentSum < exTarget1) {
        left++;
    }
    else {
        right--;
    }
}
if (!found) {
    console.log("No pair found");
}
//# sourceMappingURL=TwoSumTarget.js.map