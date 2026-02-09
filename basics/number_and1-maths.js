//here score is in undefined data type
const score = 400
console.log(score);

//here we are making sure that it is a number data type 
const balance = new Number(100)
console.log(balance)
console.log(balance.toString())// make it a string
console.log(balance.toString().length)
console.log(balance.toFixed(2)) // fix the precision of decimal values after point

// toprecision() -> makes that how many numbers should be displayed in total
const othernumber = 23.8966
console.log(othernumber)
console.log(othernumber.toPrecision(3))// value that will come out is 23.9
console.log(othernumber.toPrecision(2))// value that will come out is 24

const hundreds = 1000000
console.log(hundreds.toLocaleString()) // make it a string in , repersented way
console.log(hundreds.toLocaleString('en-us')) // make it in US standard
// for indian 'en-IN'


// ++++++++++++++ Maths +++++++++++++++++ //

//default library in javascript
console.log(Math)
console.log(Math.abs(-4))
console.log(Math.round(4.3))
console.log(Math.ceil(4.2)) // top value
console.log(Math.floor(4.7)) // bottom value
console.log(Math.max(4,4,3,2))
console.log(Math.min(4,4,5,6))


console.log(Math.random()) // it always give random values between 0 to 1
// making a dice random output
console.log(Math.floor((Math.random()*10)+1))//multiplied by 10 to make output 0 to 10 not to 1
// and 1 is added to it to make output 1 to 10
console.log(Math.floor(Math.random()*(6-1+1)+1));


const min = 10
const max = 20
//formula to calculate 
console.log(Math.floor(Math.random()*(max-min+1)+min))