"use strict";
var names = ["Tom", "peter", "pattrick"];
console.log(names);
console.log(typeof names);
console.log(names.length);
console.log(names[3]);
for (var j = 0; j < names.length; j++) {
    console.log(names[j]);
}
for (var k in names) {
    console.log(names[k]);
}
console.log(names.join(", "));
console.log(names.indexOf("pattrick"));
console.log(names.slice(1, 3));
let fruits = ["apple", "banana", "cherry"];
//# sourceMappingURL=array1.js.map