const name1:string='play';
const name2='Play';
const name3='10';

//console.log(name3);


let array1= new Array (0,1,2,3,4,5);
let add1=0;
//console.log(array1);
array1.push(6); // addin to last
array1.unshift(1); //add to first 
array1.slice(2); // remove/slice the first 2 value 
array1.slice(1,4); // print only 1 & 4 
array1.pop(); // remove the last value

for (let i = 0; i < array1.length; i++) {
    add1 += array1[i]
    //add1 = add1+
}
let average = add1/array1.length;

//console.log(average)

let s=10;
s=s+3;
s+=3;
s=s-3;
s-=3;


const teacher =[
    {name1:"jayaraj", class:8},
    {name1:"raj",class:7}
]

console.log(teacher[0].name1)
console.log(teacher[1].class)
console.log(teacher[0].name1.length)