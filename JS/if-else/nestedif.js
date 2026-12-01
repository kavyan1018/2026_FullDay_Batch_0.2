/*
    -> one cond -> t
        -> one condition    
                -> check 

    if(condition 1 -> t){

        if(condition 1 -> 1){
        
            // code 

        }
        else{
            
        }
    }
    else{
    
    }
*/


// check u are ali for vote or not 

let age = 12;
let Voter_Id = true;

if (age > 18) {
    console.log("You Have Valid Voter Id : ?")
    if(Voter_Id == true){
        console.log("U can Vote");
    }
    else{
        console.log("U can't Vote");
    }
}
else{
    console.log("U can't Vote :)");
}