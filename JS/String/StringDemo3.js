// 19. search()   -> ex -> index -> not -1
let str = "Hello JavaScript"
console.log(str)
console.log(str.search("Hello"))
console.log(str.search("Python"))
console.log(str.search("rip"))

// Regular expressions:
/*

    Regex Symbols 

    0-9 -> numebrs -> str -> numerbs find   -> Single digit 
    0-9+ -> group of Numbes 
    g -> Globally find all matches 
    A - Z   -> -> Single Char
    A - Z+   -> Gorup of Upper char
    a - z    -> Single Char
    a - z+  -> -> Gorup of Lower char
    [a-zA-Z]+  -> Group of loer & Upper 
    +  -> one or more occ

*/

let str2 = "Royal123Technosoft"

console.log(str2)
console.log(str2.search(/[0-9]/))
console.log(str2.search(/[A-Z]/))

// 20. match()

let str3 = "Royal12 38 Technosoft456"
console.log(str3)
console.log(str3.match(/[0-9]/g))
console.log(str3.match(/[0-9]+/g))
console.log(str3.match(/[A-Z]+/g))
console.log(str3.match(/[a-z]+/g))
console.log(str3.match(/[a-zA-Z]+/g))