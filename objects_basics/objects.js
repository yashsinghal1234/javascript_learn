//singleton -> when we create a object using constructor
// Object.create is constructor and a way to create a singleton object

//object literals

const mySym = Symbol("key1")

const Jsuser ={
    name: "Yash",
    age: 20,
    location: "India",
    email: "yash@google.com",
    mySym1:"Key1", //here we are using symbol as a key but it is not a symbol data type
    [mySym]:"Key1", //now we can access it using square bracket notation and it will give us the symbol data type
    "full name": "Yash singhal", //now we cannot access it using dot notation
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}
delete Jsuser.age
//console.log(Jsuser.age) // undefined
//console.log(Jsuser.email)
//console.log(Jsuser[email])// gives error as email is taken as string so
//console.log(Jsuser["email"])
//console.log(Jsuser.full name) gives error 
//console.log(Jsuser["full name"]) // it is only way to access it
//console.log(typeof Jsuser.mySym1) // it is a string
//console.log(Jsuser[mySym]) // it is a symbol

// we can change the value of the object
Jsuser.email = "yash@chatgpt.com"
console.log(Jsuser.email)

// now we cannot change the value of the object
 //Object.freeze(Jsuser)
 Jsuser.email = "yash@microsoft.com"
 console.log(Jsuser)


//functions in objects
Jsuser.greeting = function(){
    console.log("Hello Js user")
}

console.log(Jsuser.greeting) // gives function (anonymous)
console.log(Jsuser.greeting()) // gives error as the object was freeze
// after removing freeze it will give Hello Js user

// we can also use arrow function in objects
Jsuser.greetingTwo = function(){
    console.log(`Hello Js user, ${this.name}`)
}

console.log(Jsuser.greetingTwo()) // gives Hello Js user, Yash

// somtimes we want to create many objects which points to similar things

function Hotel(name,rooms,booked){
    this.name = name,
    this.rooms = rooms,
    this.booked = booked,
    this.checkavailability = ()=>{
        return this.rooms - this.booked
    }
}

// we need to declare a object var 
let jhotel = new Hotel("Quary",40,25)

console.log(jhotel)