const user = {
    username: 'hitesh',
    loginCount: 8,
    signedIn: true,

    // method creation
    getUserDetails: function(){
        console.log("got user details from database");
        console.log(`username: ${this.username}`) 
        console.log(this) // here it will the current object details
    } 
}

console.log(user.username)
console.log(user.getUserDetails());

/* here this will give the global execution context
currently here it will be empty but when console it in the browser it will give the window as global execution context 
 */
console.log(this)

/*
 if thought about making a new user object named user2, we have to write the whole code again 
 this is a problem for which constructor function is created

 */

 function User(username, loginCount, isLogggedIn){
    this.username = username
    this.loginCount = loginCount
    this.signedIn = isLogggedIn

    this.greeting = function(){
        console.log(`welcome ${this.username}`);
    }

    return this
}

/* here we will see that values have been overwritten 
the values of the userone have been overwritten by the usertwo even if we print the userone values of the usertwo is shown
*/

// const userone = User('hitesh', 12, true)
// const usertwo = User('chai', 11, false)
// console.log(userone);
// console.log(usertwo)

/*
but if we add the new key word which is a constructor
both will become a new object

now, whenever we use new object, it create a blank object 
now a constructor function is called due to this new which takes all the arguments
and they got injected into the blank object created by this
finally we get everything
*/

const userone = new User('hitesh', 12, true)
const usertwo = new User('chai', 11, false)
console.log(userone)
console.log(usertwo)

// check about the constructor function
console.log(userone.constructor); //here it is basically User function
console.log(userone instanceof User); // tells if the userone is a instance of user or not
