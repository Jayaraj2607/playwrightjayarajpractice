

const Numb:number[]=[0,1,2,3,4,5,6,7,8]
let even:number[]=[]
let odd:number[]=[]
let prime:number[]=[]

for(const num of Numb)
{
    if(num % 2===0){
        console.log(`${num} this is even`);
        even.push(num);

    }

    else
    {
       console.log(`${num} this is odd`);
        odd.push(num); 
    }

    let isprime=true;
    if (num <=1){
        isprime=false;
    }
    else{
        for (let i=0;i<num;i++){
            if(num % i === 0){
                isprime = false;
                break;
            }
        }
    }
    if(isprime){
        prime.push(num);
    }
    console.log(odd,even,prime)
}


