
/* What is Call Back Function*/
let myProm = new Promise((resolved, rejected)=>{
  console.log("Pendibg");
  setTimeout(()=>{
  console.log("PROMISED RESOLVED");
  resolved(["Test", "Data", "For Resolved"]);

  }, 3000);  
});
console.log(myProm);
myProm.then((res)=>{console.log(res)});
