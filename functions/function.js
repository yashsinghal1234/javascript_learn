// function saymyname(){

// }

// saymyname(); is execution of function

// saymyname is reference of function

function add(a,b){
    return a+b
}

// console.log(add(2,3));
// console.log(add('a',2));

function loginuser(username){
    return `${username} just logged in`
}

//console.log(loginuser('hitesh'));
//console.log(loginuser()); //undefined just logged in

function calculateCartprice(...num1){ // ...num1 is rest operator which is used to take multiple arguments and return them in array
    return num1
}

//console.log(calculateCartprice(200,300,400,500));
//... also works as a spread operator depending on the use case

function calculateCartprice2(val1,val2,...num1){
    return num1
}

//console.log(calculateCartprice2(200,300,400,500,600,700));
// here val1 and val2 are fixed arguments and num1 is rest operator which is used to take multiple arguments and return them in array


const user = {
    username: "hitesh",
    price: 199
}


function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
}

//handleObject(user)

// in object if we do prices instead of price it will give us undefined

const user2={
    username: "sam",
    prices: 199
}

//handleObject(user2) //username is sam and price is undefined


handleObject({
    username: "sam",
    price: 199
}) //username is sam and price is 199


const myNewArray = [2,3,4,5,6,7,8,9,10]

function returnSecondValue(getArray){
    return getArray[1]
}

//console.log(returnSecondValue(myNewArray));

// we can pass array as an argument to a function
 console.log(returnSecondValue([2,3,4,5,6,7,8,9,10]));

