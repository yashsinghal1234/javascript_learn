// for of

const arr = [1, 2, 3, 4, 5];

for (const i of arr){ //automatically iterates through the array
    //console.log(num);
}


const greetings = ['hello', 'hi', 'hey', 'howdy']

for(const greeting of greetings){
    //console.log(greeting) // prints each greeting in the array
}

const str = 'hello world'
for(const char of str){ // iterates through each character in the string
    //console.log(char)
}

// Maps -> holds key-value pairs (unique values and ordered)
// Maps are iterable and can be used with for..of loop
const map = new Map()
map.set('name', 'John')
map.set('age', 30)
map.set('city', 'New York')
map.set('country', 'USA') 
map.set('name','john')

//console.log(map) // prints the map with unique keys
//console.log(map.get('name')) // prints 'john' because the last value overwrites the previous one

for(const [key,value] of map){
    //console.log(key,':-',value)
}

const myObj = {
    'game': 'football',
    'sport': 'cricket',
    'language': 'hindi'
}
//for(const [key,value] of myObj){
    //console.log(key,':-',value) // throws an error because objects are not iterable
//}

// for..in loop
// for..in loop is used to iterate over the properties of an object
// for..in loop is not recommended for arrays because it iterates over all enumerable properties, including inherited ones

const obj = {
    name: 'John',
    age: 30,
    city: 'New York'
}
for(const key in obj){
    //console.log(key,':-',obj[key]) // prints the key and value of each property in the object
}

// when we use for..in loop on an array, it iterates over the indices of the array
const arr1 = ['apple', 'banana', 'orange']
for(const key in arr1){
    //console.log(key,':-',arr1[key]) // prints the index and value of each element in the array
}

// for..in can not be used with maps because maps are not objects
for(const key in map){
    //console.log(key,':-',map[key]) // it does not throw an error but does not run or prints any thing 
    //we will study about it later
}

// for..each loop
// for..each loop is used to iterate over the elements of an array
// for..each loop is not recommended for objects because it does not work on objects

const coding = ['html', 'css', 'js', 'react', 'nodejs']
coding.forEach(function (item) {
    //console.log(item) // prints each item in the array
})

coding.forEach((item) => {
    //console.log(item) // prints each item in the array
})

function printme(item){
    //console.log(item)
}

coding.forEach(printme) // prints each item in the array

coding.forEach( (item,index,arr) => { //these are the parameters of the forEach loop
    //console.log(item,index,arr)
})

const mycoding = [
    {
        language: 'html',
        level: 'beginner'
    },
    {
        language: 'css',
        level: 'intermediate'
    },
    {
        language: 'js',
        level: 'advanced'
    }
]

mycoding.forEach((item) => {
    //console.log(item)// prints each objects in the array
    //console.log(item.language, item.level) // prints the language and level of each object in the array
})

const values = coding.forEach((item) => {
    //console.log(item)
    // it will not return anything because forEach does not return anything even if we return something from the forEach loop
    //return item
})

//console.log(values) // prints undefined because forEach does not return anything
// forEach does not break or return like for..of or for..in loop

const mynums = [1, 2, 3, 4, 5]
const newnums = []
mynums.forEach((num)=> {
    if(num>2){
        newnums.push(num) // pushes the number to the new array if it is greater than 2
    }
})

//console.log(newnums)