//  prime numebrs 

let num = Number(prompt("Enter the Numebr :"))
let count = 0;

for(let i = 1; i <= num; i++){

    if(num % i == 0){
        count++;
    }
}

if(count == 2){
    console.log("Prime Numebr")
}
else{
    console.log("Not Prime Numebr ")
}