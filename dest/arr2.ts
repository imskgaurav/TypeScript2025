/*Using square bracket*/

let numbers1: number[] = [1, 2, 3, 4, 5];
let strings1: string[] = ["hello", "world"];
 
/*2. Using the Array generic type:*/    
let numbers2: Array<number> = [1, 2, 3, 4, 5];
let strings2: Array<string> = ["hello", "world"];
 /*3. Array of mixed types (union type):    */   
let mixed1: (string | number)[] = [1, "hello", 2, "world"];
// or
let mixed2: Array<string | number> = [1, "hello", 2, "world"];

 /*Tuple (fixed-length array with specific types): */
 let tuple: [string, number] = ["hello", 42];

 /**operation on Arrays*/ 
 function areArraysEqual(arr1: string[], arr2: string[]): boolean {
    if (arr1.length !== arr2.length) return false;
    return new Set([...arr1, ...arr2]).size === arr1.length;
}

// Only works if arrays have no duplicates
const uniqueArray1 = ["apple", "banana", "cherry"];
const uniqueArray2 = ["banana", "cherry", "apple"];
console.log(areArraysEqual(uniqueArray1, uniqueArray2)); // true

function compare2Arrays( arr1 : string[] , arr2 : string []): boolean{

    const set1 = new Set(arr1);
    const set2 = new Set(arr2);
    if(set1.size !==set2.size) return false;
    return[...set1].every(elm => set2.has(elm));
    

}
console.log("2 Arrays are :"+compare2Arrays(uniqueArray1, uniqueArray2))