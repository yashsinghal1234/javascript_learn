// console.log("2">1)
// console.log("2"<1)
// console.log("2">"12")
// console.log(null >0)
// console.log(null == 0)
// console.log(null <0)
// console.log(null>=0)

// the reason is that an equality check == and comparision > < >= <= work differently.
// comparison convert null to a number treating it as 0
// that's why null>=0 is true and null>0 is false

// console.log(undefined == null) // true
// console.log(undefined == 0)
// console.log(undefined >=0)

// console.log(NaN == NaN) // false 

// === checks the data type also

// console.log(1 == "1") // true
// console.log(1 === "1") // false

// console.log(null == undefined) // true
// console.log(null === undefined) // false

/*
The Nullish Coalescing Operator (??)
The ?? operator returns the first argument if it is not nullish (null or undefined).

Otherwise it returns the second argument.
 */

let name = null;
let txt = "missing"
//console.log(name ?? txt)

let val1 = 5 ?? 10 // 5
val1 = null ?? 10 // 10
val1 = undefined ?? 10 // 10
val1 = NaN ?? 10 ?? 15 // 10

/* 
The Optional Chaining Operator (?.)
The ?. operator returns undefined if an object is undefined or null (instead of throwing an error).
*/

let person = {
  name: "John",
  address: {
    city: "New York",
    street: "123 Main St"
  }
};

//console.log(person?.address?.city ?? "Unknown") // Output: New York

const car={
    model: "BMW",
    year: 2020,
}
//console.log(car?.model) // BMW
//console.log(car?.price) // undefined


// if(){
//  any block of code
// } 

// falsy values:
// 0, "", null, undefined, NaN, false,-0,BigInt 0n

// truthy values:
// "0",'false',[],{},function(){},true,BigInt 1n,Symbol(),-1,Infinity,-Infinity, any string

// for checking array or object is empty
const arr = []
if(arr.length === 0){
    //console.log("array is empty")
}

const emp = {}
if(Object.keys(emp).length === 0){
  //  console.log("object is empty")
}

//ternary operator
// condition ? true : false
const age = 18
const isAdult = age >= 18 ? "Adult" : "Minor"
//console.log(isAdult) // Adult