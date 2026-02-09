// using constructor

//Both are the same
//const tinderUser = new Object()

const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "sammy"
tinderUser.isloggedIn = false

//console.log(tinderUser)

const regularUser = {
    email: "Some@gmail.com",
    Fullname: {
        userfullname: {
            firstname: "yash",
            lastname: "singhal"
        }
    },
    id:213
}

//console.log(regularUser)
//console.log(regularUser.Fullname)
//console.log(regularUser.Fullname.userfullname.firstname)

const obj1 = {1:"a",2: "b"}
const obj2 = {3:"a",4: "d"}


//***concatenate objects*****/
//const obj3 = {obj1,obj2}
//const obj3 = Object.assign(obj1,obj2)
const obj3 = {...obj1,...obj2}
//console.log(obj3)


/*array of objects*/
const user = [
    {
        id: 1,
        email:"h@gmail.com"
    },
    { 
        id:2,
        email:"g@gmail.com"
    },
    { 
        id:3,
        email:"i@gmail.com"
    },
]
 
//console.log(user[1].email)

//console.log(tinderUser)
//console.log(Object.keys(tinderUser)) // gives array of keys like [key,key]
//console.log(Object.values(tinderUser))// gives array of values like [value,value]

console.log(Object.entries(tinderUser)) // gives array of key value pairs like [[key,value],[key,value]]

console.log(tinderUser.hasOwnProperty('isloggedIn')) // checks if the property is present in the object and returns true or false



