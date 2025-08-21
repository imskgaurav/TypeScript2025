var names :string[]=["Tom", "peter", "pattrick"]
console.log(names)
console.log(typeof names);
console.log(names.length);
console.log(names[3])
/*For loop*/
for(var j=0; j<names.length; j++){
    console.log(names[j])
}
/** For Loop with in operator**/

for (var k in names){
      console.log(names[k])
}
//### Array Methods
console.log(names.join(", "));
console.log(names.indexOf("pattrick"));
console.log(names.slice(1, 3));
//Declare Array
let fruits: Array<string> = ["apple", "banana", "cherry"];