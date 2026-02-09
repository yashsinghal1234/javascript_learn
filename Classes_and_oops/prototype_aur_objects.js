function multiplyby5(num) {
    return num * 5;
}

multiplyby5.power = 2;

console.log(multiplyby5.power);
console.log(multiplyby5.prototype);

function createUser(username, score) {
    this.username = username;
    this.score = score;
}

/*
    we can inject our own function in the prototype
    here we have created a increment and printMe function in the prototype
    we must use the new keyword as the it will update it
    remeber in the interview we must do it like this but step by step 
    but first don't use the new keyword and tell the reason for the error 
    and how important is the new keyword then use the new keyword and run the code again 
*/

createUser.prototype.increment = function () {
    this.score++;
    console.log(`score has been increment`);
};

createUser.prototype.printMe = function () {
    console.log(`score is ${this.score}`);
};

const chai = new createUser("chai", 25);
const tea = new createUser("tea", 250);

chai.printMe();
chai.increment();
chai.printMe();

/*
Here's what happen behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new javascript object.

A prototype is linked: The newly created object gets linked to the prototype property of the costructor function.
this means that it has acccess to properties and methods defined on the constructor's proptotype

The consructor is called: The costructor function is called with the specified arguments and this is bound to the newly 
created object. If no explicit return value is specified from the constructor, Javascript assumes this, the newly created object, 
to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value
(object, array, function, etc.) the newly created object is returned.
*/

let myName  = "hitesh     " // if take the lenght it will give me 11 so i write a funtion true length so that we don't have to write the trim() again and again

console.log(myName.length)

String.prototype.trueLength = function(){
    console.log(`true length is ${this.trim().length}`)
}
myName.trueLength()

let myHeros = ["thor" ,"spiderman"]

let heropower = {
    thor: "Hammer",
    spiderman: "sling",

    getSpiderpower: function(){
        console.log(`spidy power is ${this.spiderman}`);
    }
}

/*
    here we are adding the prototype ot the top of the hieracy directly to the object
    that means it will apply to all array,string,function etc
*/
Object.prototype.hitesh = function(){
    console.log(`hitesh is present in all objects`)
}

console.log(heropower.hitesh());
console.log(myHeros.hitesh())

//inheritence
const user = {
    name: 'chai'
}

const teacher = {
    makeVideo: true,
    __proto__: user
}

const teachingSupport ={
    isAvaliable: false
}

// i want to connect the both we use __proto__

teachingSupport.__proto__ = teacher

//modern syntax
Object.setPrototypeOf(teachingSupport, teacher)
