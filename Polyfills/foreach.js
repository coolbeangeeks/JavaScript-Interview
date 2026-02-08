let arr=[1,2,3,4,5,6];
arr.forEach((el)=>console.log(el*2)); 
Array.prototype.myforEach=function(cb){
    for(let i=0;i<this.length;i++){
        console.log(cb(this[i]))
    }
}
arr.myforEach((el)=>el*2);
