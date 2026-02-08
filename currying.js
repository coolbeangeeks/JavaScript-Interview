let sum=0;
function curried(a){
    if(a===undefined) return sum;
    sum+=a;
    return curried
}
let finalsum=curried(2)(3)(4)()
console.log(finalsum)

// without global varaible 
function curried2(a){
    let sum=a || 0;
    function innersum(b){
        if(b===undefined)return sum;
        sum+=b;
        return innersum
    }
    return innersum

}
let finalsum2=curried2(2)(3)(4)();
console.log(finalsum2)

// arrow function 
function curried3(a){
    let sum=a|| 0;
    return (b)=>(b===undefined)?sum:(sum+=b,(curried3(sum)))
}
let finalsum3=curried3(2)(3)(4)()
console.log(finalsum3)