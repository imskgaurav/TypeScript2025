/*https://www.totaltypescript.com/concepts/any-type*/

function greet(name :any){

console.log(`Hello, ${name}`);
}
greet("Saii");
greet(233);

/*unknown Type*/

function greeting(name : unknown){

    if(typeof name =="string"){

        console.log('Hello  ${name}');

    }

}

greeting("Kapill");
