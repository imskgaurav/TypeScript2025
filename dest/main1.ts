class Coder{
  
  constructor(
   public readonly name : string, 
   public music : string, 
   private age: number, 
   protected lang :string= 'TYPESCRIPT'

  ){

  this.name=name,
  this.music = music,
  this.age= age,
  this.lang= lang

  }  

  public getAge(){
    return `hello, I am ${this.age}`
  }

}
const Dave = new Coder(`Dave`, `Classic`,45);
console.log(Dave)
console.log(Dave.getAge())
const Preet = new Coder(`Preetam`, `Classic`,25, "C#");
console.log(Preet)
console.log(Preet.getAge())

/** */
class WebDev extends Coder{
  computer: string;
  constructor(computer :string, music:string,name:string, age:number){

     super(name, music, age);
     this.computer= computer;
     this.lang= `JAVA`

  }
  

}
const webDev1 =  new WebDev(`PC33`, 'raheman', 'DEESH', 34);
console.log(`Inhertinace Class Output`)
console.log(webDev1)
console.log(typeof webDev1);
