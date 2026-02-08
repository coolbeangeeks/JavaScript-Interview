let arr=[1,2,3,4,5,6];
let newval=arr.reduce((el,acc)=>acc+el,0);
console.log(newval)  // inbuilt reduce;

Array.prototype.myreduce=function(cb,intialval){
    let sum=intialval;
    for(let i=0;i<this.length;i++){
        sum=cb(this[i],sum);
    }
    return sum;
}
const finalsum=arr.myreduce((el,sum)=>el+sum,0);
console.log(finalsum)