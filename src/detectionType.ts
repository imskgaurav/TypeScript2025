//https://www.youtube.com/watch?v=YVdA86aSBGY&t=473s
function detectType(value: number|string): string {
    return  value.toString().toUpperCase();
}

let detectedValue = detectType(123);
console.log(detectedValue); // "123"
console.log(detectType("Hello")); // "hello"
 let str4= " "
 console.log(typeof str4); // "" (empty string)
 let val2= null;
 console.log(typeof val2); // "object"