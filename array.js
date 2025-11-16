//using square bracket

let num = [] // empty array
console.log(num);
console.log(typeof num);// object

console.log(Array.isArray(num)) // true

let arr1 = [1,3,4,5,6]
console.log(arr1)

// using array constractor
let fruits = new Array("apples","banana", "Oranges")
console.log(fruits)

//using array literal , array support all type data

let mixedarr = Array(`apple`,`true`,10,{name:"john"});
console.log(mixedarr)
console.log(mixedarr[3])// accessing 

mixedarr[1] = false // replacing value
console.log(mixedarr)

delete mixedarr[2]
console.log(mixedarr)// [ 'apple', false, <1 empty item>, { name: 'john' } ]

let arr2 = [10,20,30,40]
for(let i = 0; i < arr2.length; i++){
    console.log(`at index ${i} value is ${arr2[i]}`)
}
//for of loop  for value only not index
