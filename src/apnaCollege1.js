// let Obj1= {
//     item : "pen",
//     price: 100,
// };
// let outPut1= `The price of one ${Obj1.item} is rupees ${Obj1.price}  `
// //let outPut = `The price of ${obj.item} is: ${obj.price}`;
// console.log(outPut1);
//   let marks = [45, 33, 50, 33]
//   let sum=0;
//   for (let val of marks) {
//       sum += val;
//   }
//   let avg=sum/marks.length;
//   console.log(avg);
//   let outPut2= `The average marks is : ${avg}`;
let finalPrice = 0;
  let prices = [250, 645, 300, 900,50];

  for (let val1 of prices) {
    console.log("val1 is :"+val1);
    finalPrice = val1*0.1;
    finalPrice = val1 - finalPrice;
    console.log("finalPrice is :"+finalPrice);
  }

  prices.forEach(n => console.log(n));
  let discountedPrices=prices.map(n=>n-(n*0.1));
  discountedPrices.forEach(n => console.log(n));
