// Array method
// add remove item
let num = [10,20,30]

//at the end of array push and pop
num.push(50)
console.log(num)

num.pop()// delete from end
console.log(num)

console.log(`now for beggining`)
let nums = [20,30,40,50]
//beggining at the array
nums.unshift(60) // add at beggining
console.log(nums)
nums.shift() // remove from beggining
console.log(nums)

// slice print start to end not include end
console.log(`slice method`)
let nums1 = ["i","love","you","javascript"]
console.log(nums1.slice(1,3))

console.log(nums1.slice(-2)) // print from end
console.log(nums1.slice(2)) // from begin

//copy data
let copynums = nums.slice()
console.log(copynums) 

console.log(`now splice use add delete replace`)
//splice for add delete replace
// syntax
// arr.splice(startindex,deletecount,arg1,arg2...)

console.log(nums)
nums.splice(1,1)// delete from 1 , 1 element from start
console.log(nums)

nums.splice(0,2, "20","30","40","60")
console.log(nums)

//concate
console.log(`concate now`)
let num2 = [1,2,3]
console.log(num2.concat([4,5]))
console.log(num2.concat(num2))

//iterate
;[20,30,40].forEach(function(item, index, array){
    console.log(`${item} is at index ${index} in ${array}`)
});

//searching in array 
let arr = [2,0,false]
console.log(arr.indexOf(0)); // 1
console.log(arr.indexOf(false)); // 2
console.log(arr.indexOf(null)) // -1 means not in array

console.log(arr.includes(2)) // true
console.log(arr.includes(1)) // false

let users = [
    {id:1, name: "raj"},
    {id:2, name:"shakie"},
    {id:3, name:"nasa"},
]
let user = users.find(function(item){
    console.log(item)
})
console.log(users)

// split and join