const user = {
    username : "hitesh", // prop
    price: 999, // both are prop

    welcomeMessage: function(){     // it is called methods
        console.log(`Welcome ${this.username}`);
        console.log(this) // this refer to the current context
    }
}
console.log(user.welcomeMessage());
// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

console.log(this) //produce empty object as global context is empty
// In browser we have window object as global context
// inside a function non-strict mode this will be window
// inside a function strict mode this will be undefined
// In arrow function this will be the lexical scope of the function
// inside a event handler this will be the element that triggered the event
// In class this will be the instance of the class



// Note: Arrow functions do not have their own "this" value, they inherit it from the enclosing lexical context.
// strict mode prevents accidental use of global variables and makes it easier to write secure JavaScript code.
// In strict mode, this inside a function will be undefined if the function is called without an object context.


function chai2(){
    console.log(this)
}
//chai2() // window object in non-strict mode
function chai(){
    let username = "hitesh"
    console.log(this.username) //undefined
}
//chai() //function in strict mode

const chai3 = () => {
    let username = "hitesh"
    console.log(this)
    console.log(this.username)
}

chai3()

const addtwo = (num1,num2) => {
    return num1 + num2
}
// below is implicit way of arrow function
const addthree = (num1,num2,num3) => num1 + num2 + num3 // here we are not using return keyword
// if we put the curly braces then we have to use return keyword
// we can put (num1+num2+num3) also
console.log(addtwo(2,3))
console.log(addthree(2,3,4))

// if we want to return an object from arrow function then we have to put () around the object
const addfour = (num1,num2) => ({name: "hitesh", age: 23})
console.log(addfour(2,3))