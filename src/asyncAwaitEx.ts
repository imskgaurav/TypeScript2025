async function multiply( a:number,  b: number): Promise<number> {
    return a*b;
}

async function add( a:number,  b: number): Promise<number> {
    
    return a+b;
}

//Functiona call with Then keyword
multiply(5,6).then(result => {
    console.log('Mul result is:', result);
}).catch(error => {
    console.error('Error in multiplication:', error);
});

async function main() {
    try {
        const mulResult = await multiply(4, 5);
        console.log(`Multiplication Result: ${mulResult}`);
        const additionResult = await add(10, 20);
        console.log(`result of additioon : ${additionResult}`);

    } catch (error) {
        console.error('Error occurred:', error);
    }
}

let result = main();
console.log(result); // This will log a Promise object