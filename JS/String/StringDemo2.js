// 1. length    -> to find the length of string  -> def 1 
// let str = "JavaScript"
// console.log(str.length)

// 2. toUpperCase()
// let str = "JavaScript"
// console.log(str)
// console.log(str.toUpperCase())

// 3. toLowerCase()
// let str = "JavaScript"
// console.log(str)
// console.log(str.toLowerCase())

// 4. charAt()
// let str = "JavaScript"
// console.log(str)
// console.log(str.charAt(index_num))
// console.log(str.charAt(6))
// console.log(str.charAt(-1))

// neg -> start from back side 
// console.log(str.at(-1))
// console.log(str.at(1))


// 5. includes() -> checks whether a  string contains given text 
// let str = "JavaScript"
// console.log(str)
// console.log(str.includes("Python"))
// console.log(str.includes("Java"))
// console.log(str.includes("J"))
// console.log(str.includes("j"))


// 6. startsWith() -> check the starting text 
// let str = "JavaScript"
// console.log(str)
// console.log(str.startsWith("Python"))
// console.log(str.startsWith("Java"))
// console.log(str.startsWith("J"))
// console.log(str.startsWith("j"))
// console.log(str.startsWith("Script"))


// 7. endsWith()
// let str = "JavaScript"
// console.log(str)
// console.log(str.endsWith("Python"))
// console.log(str.endsWith("Java"))
// console.log(str.endsWith("J"))
// console.log(str.endsWith("j"))
// console.log(str.endsWith("t"))
// console.log(str.endsWith("tp"))


// 8. slice() -> part dev
// let str = "JavaScript"
// console.log(str)
// console.log(str.slice(strat_index, end_index))
// console.log(str.slice(0, 4))  // Java / JavaS
// console.log(str.slice(4))
// console.log(str.slice(-6))


// 9. substring()
// let str = "JavaScript"
// console.log(str)

// console.log(str.substring(0, 4))
// console.log(str.substring(4, 10))
// console.log(str.substring(4, 0))
// console.log(str.substring(-6))  // not 

// 10. replace()
// let str = "Java Script Java Script Java Script Java Script Java Script Java Script Java Script "
// let str = "JavaScript"
// console.log(str)

// console.log(str.replace("string_ex", "New_repl"))
// console.log(str.replace("Java", "Python"))

// console.log(str.replaceAll("Java", "Python"))

// console.log(str.replace("J", "j"))
// console.log(str.replace("S", "s"))
// console.log(str.replace("a", "A"))


// 11. trim() -> string whiteSpace remove -> start , end both 

// let str = "     Java Script        "

// console.log(str)
// console.log(str.length)
// console.log(str.trim())
// console.log(str.trim().length)

// console.log(str.trimStart())
// console.log(str.trimStart().length)

// console.log(str.trimEnd())
// console.log(str.trimEnd().length)



// 12. split() -> div -> sepc point 
// let str = "Java Script"
// console.log(str)
// console.log(str.split(" "))
// console.log(str.split(""))
// console.log(str.split("a"))
// let str = "Apple, Samsung, Oppo, Vivo, Mi"
// console.log(str)
// console.log(str.split(","))


// 13. concat() -> 2 string merge

// let str1 = "Hello"
// let str2 = "World"

// console.log(str1.concat(" ", str2))



// 14. repeat()
// let str = "Hello "
// console.log(str)
// console.log(str.repeat(3))


// 15. padStart(target_length, padding_char)

// let str = "1234"

// console.log(str)
// console.log(str.padStart(-9, "X"))

// 16. padEnd()
// let str = "1234"

// console.log(str)
// console.log(str.padEnd(9, "X"))


// 17. indexOf()  -> char -> index 

// let str = "Java Script"
// console.log(str)
// // console.log(str.indexOf("a"))
// console.log(str.indexOf("s"))
// console.log(str.indexOf("x"))

// 18. lastIndexOf()
// let str = "Java Script a"
// console.log(str)
// console.log(str.lastIndexOf("a"))


// 19. search()

// 20. match()
