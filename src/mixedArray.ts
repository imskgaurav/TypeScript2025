//*Array of mixed types (union type):    */   /
var mixedArray: (string|number)[]= [ 200, 4,]
console.log(mixedArray)
//`var` is function-scoped
//let` is block-scoped
let mixedArr1 :Array<string|number>=[90, "00", "Shashi"]
console.log(mixedArr1)