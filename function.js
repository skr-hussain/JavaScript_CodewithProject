// let a = 20;
// let b = 30;
// console.log(a + b);

// // fucntion declare/ define
// function add(a,b){
//     console.log(a + b);
// }
// // calling function
// add(5,10);
// add(30,50)

// // function are first class citizens

// function x(callback){
//     console.log("hello");
//     callback()
// }

// function y(){
//     console.log('bye');
// }

// x(y)

// function add(a,b){
//     return function sum(){

//     }
// }

// function calculate(num1, num2){
//     return num1 + num2;
// }
// console.log(calculate(30,40,50))

// const nums = [1,2,3,4,5];
// function printArray(arr){
//     console.log(arr);
// }
// printArray(nums); //[1,2,3,4,5]

// //cas manually array element
// const arr = [1,2,3,4,5];
// function printArray2(nums){
//     for(let i = 0; i < nums.length; i++){
//         console.log(nums[i]);
//     }
// }
// printArray2(arr); //[1,2,3,4,5]

function greetings({city,name}){
    console.log(`hello ${name} from city ${city}`);
}
greetings({name:"john", city:"Delhi"})


// function for unlimited argument
function sumwithArguments(){
    console.log(arguments)

    const argArray = Array.from(arguments)
    //console.log(argArray)

    let sum = argArray.reduce(function(acc,curr){
        return acc + curr
    }, 0)
    return sum
}

console.log(sumwithArguments(1,2,3))
console.log(sumwithArguments(1,2,3,4,5))