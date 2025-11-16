console.log("Hello world !")

/* string " ", '',
number 9 90 4.5, infinity, NaN 
bigInt 2^53-1
boolean true false
Undefined if var not inialise
Null 
sumbol

Non-primitive
object {key : "value"
Array  */
console.log(typeof "test")
let score;
console.log(score);

/* variable :- 
let const

*/
var username = "shakir-hussain"
console.log(username)

const user = "shakir"
console.log(user);

/* scope 
global
local function block
module- commonjs, module
*/
var globalvariable = 19
function xyz(){
    let value = 9
    console.log(globalvariable)
    console.log(value)
}
xyz()
// console.log(value) error value not defined

//type of Operators
//Assignment, Arithmatic, Comparison, Logical, Bitwise