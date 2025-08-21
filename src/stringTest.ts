let str1 :string = "Hello";
let str2 :string = 'World';
let str3 :string = `Hello ${str2}`;
console.log(str1);
console.log(str2);
console.log(str3);
let n1:number = 5;
let n2 :number = 10;
let n3 :number =n2 + n1;
console.log(n3);
//Convert to string
let strN1:string = n1.toString();
let strN2:string = n2.toString();
let strN3:string = n3.toString();
console.log(strN1);
console.log(strN2);
console.log(strN3);
///What’s the difference between string and String in TypeScript
// In TypeScript, 'string' is a primitive type representing textual data,
// while 'String' is a global object that wraps the primitive 'string' type.
// The 'String' object provides methods and properties for string manipulation,
// but using the primitive 'string' type is generally preferred for performance reasons.

let myObj :String = new String("new String object");
console.log(myObj);
let s1 = new String("An Object");
console.log(s1);
let s2="An Object";
console.log(typeof(s1));
console.log(typeof(s2));
console.log("Compare 2 String=>"+(s1 === s2)); // false, because s1 is an object and s2 is a primitive string  
//https://www.youtube.com/watch?v=8yg4RUEnaIk
let personName:string="Harry\""
console.log(personName);
console.log(personName.length);
