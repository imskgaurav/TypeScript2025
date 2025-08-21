interface Person{

    name : string;
    age : number;
    greet(): void;
 
}

function hello() : void{

console.log("HELLO");

}
let person : Person = {

    name :'bablu', age : 34,
    
     greet() {
         console.log("Hi Person");
     },


};
person.greet();
console.log(person.name);