// alert(3+3) // we are using node.js, not browser it will give error
let name="yash"
let num=2
let isLoggedin = false
let state //undefined
let temp = null //empty
// number => 2^53 is the range 
// bigint is used to store large numbers
// string =>""
// boolean => true/false
// null => standalone value
// undefined => means no value is assigned to it
// difference between undefined and null is that null is itself a value while undefined is a data type that is assigned to them whose value is not defined 
// null is object
// symbol => unique 
// object

console.log(typeof name)
console.log(typeof num)
console.log(typeof isLoggedin)
console.log(typeof state)
console.log(typeof temp)//object comes as a data type of null
console.log(typeof undefined)

// primitive data types => string, number, boolean, null, undefined, symbol

// reference data types or non-primitive types => arrays, objects, functions

const id = Symbol('123')
const anotherid = Symbol('123')
console.log(id == anotherid) // false
console.log(id === anotherid) // false
console.log(id) // Symbol(123)
console.log(typeof(id)) // symbol

const heros = ['shaktiman',"naagraj","doga"]

let obj = {
    name: "yash",
    age: 20
}

const myfunc = function(){
    console.log("hello world")    
}
console.log(typeof myfunc) // function
console.log(typeof obj) // object

// alert("hello world")
// prompt("Enter your name")
// confirm("Are you sure?")