class User{
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`username: ${this.username}`)
    }

    static createId(){ // on writing static it can't be access by other it is used for confidential data so that it can't be access
        return `123`
    }
}

const hitesh = new User("Hitesh")
// console.log(hitesh.createId())  // error

class Teacher extends User{
    constructor(username , email){
        super(username)
        this.email =email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")
console.log(iphone.createId()) // will still give error even your child can't access the data
