function printName(name){
    console.log(`hi $(name)`)
}
printName.city = "delhi";
printName("john")

console.log(printName.city);