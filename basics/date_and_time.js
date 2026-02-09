//All dates are calcuated from jan 1, 1970
//time is  calculated in millisecond

let myDate = new Date()
console.log(myDate)

// function to improve the representation of the date and time
console.log(myDate.toString())
console.log(myDate.toISOString())
console.log(myDate.toJSON())
console.log(myDate.toDateString())
console.log(myDate.toTimeString())
console.log(myDate.toLocaleDateString())
console.log(myDate.toLocaleTimeString())
console.log(myDate.toLocaleString())


console.log(typeof myDate)

// to create a new Date of our own
let mycreateddate = new Date(2025, 0, 23)
console.log(mycreateddate.toDateString())
// In javascript, months starts from 0
// we can also give time as parameter in milliseconds in date

// we can't date in dd-mm-yyyy format
let mydate = new Date("25-05-2013") // invalid as format should be in yyyy-mm-dd or mm-dd-yyyy
console.log(mydate.toLocaleString())

mydate = new Date("2013-05-25")
console.log(mydate.toLocaleString())

mydate = new Date("02-25-2013")
console.log(mydate.toLocaleString())

//used in polls or quizes for timestamp
let myTimestamp = Date.now()
console.log(myTimestamp)
console.log(myDate.getTime())
console.log(Math.floor(Date.now() / 1000)) // to get the value in milliseconds and become easier to compare

let newDate = new Date()
console.log(newDate.getMonth()) // provide the index of the month example january => 0 and feb => 1
console.log(newDate.getFullYear(), newDate.getMonth() + 1)

//  `${newDate.getDay()}` other way to print

// customize the printing the way 
newDate.toLocaleString('default', {
    weekday: "long",
})