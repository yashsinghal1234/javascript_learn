function Setusername(username){
    //complex Database calls is done
    this.username = username
    console.log("called")
}

function createUser(username, email, password){
    /*
    (remove the .call first then run the code then write it again then run see the difference)
    here the Setusername function is being called and the username is being stored in the context of it 
    but after the function is complete it's reference is removed that's why we don't find the username in the output
    despite the function is called.
    that's why we need to hold it's reference by using call
    but still we don't see the username in the output 
    now the second problem is that this used in the Setusername() is for his context but we need that for the 
    createUser() so we pass the first argument as this , we can pass this as optional argument, now Setusername() will 
    use createUser() this context
    */
    Setusername.call(this, username)
    this.password = password
    this.email = email
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai)