function add(a,b){
    return a + b;
}
let result = add(8,9);
console.log(result);

arrow function :- write in one line also called lamda function
// explicit and implicit return
let add = (a,b) => {
    return a + b;
}
let add = (a,b) => a + b;
let result = add(4,6);
console.log(result)

argument function not used/defined in arrow function
binding of this
function add(){
    console.log(arguments)
}
let add1 = () => console.log(arguments)

add(1,3,4,5,6)
add1(1,3,4,5,6)

const person = {
    name:  `john`,
    greet:function(){
        console.log(`greet`, this)
        console.log(`hello, my name is ${this.name}`)
    },

    greetTwo: () => {
        console.log(`greetTwo`,this)
        console.log(`hello my name is ${this.name}`)
    }
}
person.greet();
person.greetTwo();