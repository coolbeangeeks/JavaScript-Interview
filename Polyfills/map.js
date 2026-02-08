let arr=[1,2,3,4,5,6];
let newarr=arr.map((el)=>el*2);
console.log(newarr)  // inbuilt map;

Array.prototype.mymap=function(cb){
    let newarr2=[];
    for(let i=0;i<this.length;i++){
        newarr2.push(cb(this[i]))
    }
    return newarr2
}
const res=arr.mymap((el)=>el*2);
console.log(res)