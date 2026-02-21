"use strict";
function detectType(value) {
    return value.toString().toUpperCase();
}
let detectedValue = detectType(123);
console.log(detectedValue);
console.log(detectType("Hello"));
let str4 = " ";
console.log(typeof str4);
let val2 = null;
console.log(typeof val2);
//# sourceMappingURL=detectionType.js.map