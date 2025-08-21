function Demo() {
    var x = 10;
    y=50;
    if(x==10) {
//Shadowing of x :  https://www.youtube.com/watch?v=Xbw9z_H9rok&list=PLVlQHNRLflP87HiICzpS7elkihbPhYE4G&index=5     
        var x=33;
        console.log("x is now: " + x);
        console.log("y is now: " + y);
        var y;
    }
    
}
Demo()