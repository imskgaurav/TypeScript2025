/*https://www.totaltypescript.com/concepts/any-type*/
function greet(name) {
    console.log("Hello, ".concat(name));
}
greet("Saii");
greet(233);
/*unknown Type*/
function greeting(name) {
    if (typeof name == "string") {
        console.log('Hello  ${name}');
    }
}
greeting("Kapill");
