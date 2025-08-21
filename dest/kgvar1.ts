/* Java Script code*/
var a ='Flag';
console.log(a)
console.log(typeof(a))
/* Type Script code*/
var x :number=9
console.log(x)
/* var, let and const ::: var is Global scope , let is within block
 and const means we cannot change the Value */
 /* UNION type*/
 function printId( id :string | number){

     console.log(`id : ${id}`);
 }

 printId('javaScript')
 printId(34)