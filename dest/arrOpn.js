"use strict";
let a = ["Aam", "Type", "JS"];
let b = ["Shyam", "Madhav", 0];
let merge = [...a, ...b];
console.log(merge);
let num1 = [1, 2, 3, 4];
let num2 = [2, 3, 4, 5, 6];
let diff = num1.filter(x => !num2.includes(x));
console.log("Diff of 2 ARRAY :" + diff);
let commonElm = num1.filter(x => num2.includes(x));
console.log(commonElm);
//# sourceMappingURL=arrOpn.js.map