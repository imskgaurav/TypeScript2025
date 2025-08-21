let myArr1 :boolean[]= [];
console.log(myArr1);
let myArr2 :boolean[]= new Array();
console.log(myArr2);
let myArr4:boolean[] = Array();
console.log(myArr4)
myArr1= [true, false, false];
console.log(myArr1)
console.log("ARRAY function")
let fruits : string[] =['apple', 'banana', 'orange'];
console.log(fruits)
fruits.push('grapesss');
console.log(fruits)
fruits.unshift("TOMATTO")
console.log(fruits)
/*Index Based Loops*/
let emp :Array<string> ;
emp = ["toy", "ram", "Jiya", "siya"]
for(var i =0; i<emp.length; i++){
console.log(emp[i]+ " ")
console.log(emp.length)
/*For in loop*/
for(let e in emp){

    console.log(e)
    console.log("Value at index"+e+emp[e])
}

let inferredMixed = ['hello', 42];

console.log(inferredMixed[1])
/**/
inferredMixed.push(78)
inferredMixed.push(88)
console.log(inferredMixed)
console.log(inferredMixed[2])
}