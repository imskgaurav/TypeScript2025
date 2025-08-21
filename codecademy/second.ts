let firstName= 'murali !';
console.log(firstName.toLowerCase());
console.log(firstName.toUpperCase());
console.log(firstName.length);
let userId= 3344.888;
console.log(userId.toFixed())
let array = [10, 2, 5, 12, 7];
var temp = array[4];
  array[4]=array[0];
  array[0] = temp;
  console.log("Array after swapping : " +array);
  
  array.pop();
  console.log("After One POP : " +array);