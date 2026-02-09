/*
the promise is a object that is used to do async work 
we get data in promise and is successfull in getting the data then we pass the data in resolve 
as it resembles the success the work to be done on the data is then written in then() 

if we are unsuccessfull in getting the data, or something happen wrong then reject will get trigger 
[remember that we can also pass the parameter to reject] 
reject is connected to the catch()
*/
/*this is the construction of the promise */


// 1st way
const promiseOne = new Promise(function(resolve,reject){
    //Do an async task
    //Database calls, cryptography, network call
    setTimeout(function(){
        console.log('Async task is complete')
        resolve()
    },1000)
})

//resolve is connected to then
promiseOne.then(function(){
    console.log("Promise consumed")
})

// 2nd way
new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2")
        resolve()
    }, 2000)
}).then(function(){
    console.log("async 2 resolved")
})


// when doing our async work, we get are data and the work we do is in then()
// we can pass the data to which we have work in resolve 
const promiseThree = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username : 'chai',
            email: "chai@example.com"
        })
    },3000)
})

promiseThree.then(function(user){
    console.log(user)
})

const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true //change it and check
        if(!error){
            resolve({username: "hitesh", password: "123"})
        }
        else{
            reject("ERROR: Something went wrong")
        }
    },4000)
})

// NOTE important as this comes in use in connecting the user data base 
// how without desturcturing the object we get the property of it
// for this we use then linkage
promiseFour.then(function(user){
    console.log(user)
    return user.username
}).then(function(username){
    console.log(username)
}).catch(function(error){
    console.log(error);
}).finally(function(){
    console.log("The promise is either resolved or rejected");
})

// finally() will take place either resolve or not

const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true //change it and check
        if(!error){
            resolve({username: "javascript", password: "123"})
        }
        else{
            reject("ERROR: JS went wrong")
        }
    },5000)
})

// now we will not handdle it with then 
// we are going to use async/await it wait till the work promise is not done and if promise fails it will give error
// if it give error then why are using it instead of the then() and catch()?
// bcz there are many circumstances where we need data first then only we will proceed furthur
// in that type of the data type we need async/await the most

// if we run this it will give us error as the above promise is giving reject 

// async function consumePromiseFive(){
//    const response = await promiseFive
//    console.log(response);
// }


// here we used the try and catch method for error
async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error)
    }
}
consumePromiseFive()

// 1st way

async function getAllUsers(){
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        console.log(data)
    }
    catch(error){
        console.log("E: ",error)
    }
}

// getAllUsers()

// 2nd way
/*
    1st'ly we use the XMLHttpRequest to get the data
    now we use the fetch method but earlier it can't be use it in node js as it uses the browser api's -steam
    and abortControl() [which is used to stop the request mid way] so the node js owner said to write the there own web browser stream api
    and abortControl it has it's own code 
    that's how fetch was added to the node js

    fetch is the method starts the process of fetching a resource from the network, return a promise which is fulfilled once the response is available.
    fetch promise only rejects when a network error is encountered.
    fetch promise does not reject on Http errors like 404 etc. here we get the message of 404 error not as reject but as a response.
    Instead, a then() handler must check the Response.ok and/or Response.status properties\
    read more in the mdn documentation
*/

// fetch('https://jsonplaceholder.typicode.com/users')  // this url gives you the ids of the people
// .then(function(response){
//     return response.json()
// })
// .then(function(data){
//     console.log(data)
// })
// .catch(function(error){
//     console.log(error)
// })
