/*

    for(ini; con; inc/dec){
    
        for(ini; con; inc/dec){

            // code

        }

    }

*/

// for (let i = 0; i < 5; i++) {  // outer loop -> row

//     let row = "";    // stroes all the starts for the current row 

//     for (let j = 0; j < 5; j++) {  // inner loop -> cols 

//         row = row + "* ";

//     }

//     console.log(row)
// }


// let i = 1;

// while (i <= 5) {

//     let row = "";

//     let j = 1;

//     while (j <= 5) {

//         row += "*";
//         j++;
//     }

//     console.log(row);
//     i++;
// }


// let i = 1;

// do {

//     let row = "";

//     let j = 1;

//     do {

//         row += "*";
//         j++;
//     } while (j <= 5);

//     console.log(row);
//     i++;
// } while (i <= 5);


// task 


for (let i = 1; i <= 5; i++) {  // outer loop -> row

    let row = "";    // stroes all the starts for the current row 

    for (let j = 1; j <= 5; j++) {  // inner loop -> cols 

        if(i == 1 || i == 5 || j == 1 || j == 5){

            row += "* "
        }
        else{
            row += "  "
        }

    }

    console.log(row)
}