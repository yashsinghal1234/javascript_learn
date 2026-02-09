class User{
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username is ${this.username}`)
    }
}


/* 
    teacher is extends user means teacher can class can use the data and the functions of the user class
*/
class Teacher extends User{
    constructor(username, email, password){
        super(username) // the super() is used to take the data from the class to the class
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai2 = new User("chai")
const data = new Teacher(chai2.username, "chai@gmail.com", "123")
console.log(data.logMe())
console.log(data.addCourse())