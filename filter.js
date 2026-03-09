let Arr = [1,2,3,4,5,6];
let evenArr = Arr.filter((val)=>{
    return val>3;
});
console.log(evenArr);

let arra = [1,2,3,4,5];
const output = arra.reduce((res, curr)=>{
    return res+curr;
});
console.log(output);//15
