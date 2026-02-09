// In javascript array can hold different type of elements with different data types
const myArr = [1, 2, 3, 4, 5, true, "yash"]

// javascript array are resizable
// javascript array are not associated
// javascript array - copy operations create shallow copies
// shallow copyies is a copy whose shares the same references point to the object from which they are copied
// changes made in shallow copies are also reflected in original object
// deep copy is a copy who doe not share the reference point
const myArr1 = myArr
myArr1[0] = 100 // it will change the value in both the array as they are shallow copies
console.log(myArr) // [ 100, 2, 3, 4, 5, true, 'yash' ]

const myheroes = ["shaktiman",,"naagraj"] // In this array we have given extra space for a element but it is not defined
// when we console it will return [ 'shaktiman', <1 empty item>, 'naagraj' ]
//console.log(myheroes)

const myArr2 = new Array(1 ,2,3,4,5)
//console.log(myArr[0])

// Array methods

myArr.push(6)
myArr.push(7)
myArr.pop() // remove
myArr.unshift(8) //add element to the start of the array but it time consuming and not optimistic
myArr.shift() // remove element from the start of the array
//console.log(myArr)

// console.log(myArr.includes(9)) //tells if array contains elements or not
// console.log(myArr.indexOf(9)) //provide the index of the element if exist otherwise return -1

const newArr = myArr.join(" ") //it bindes the elements and make them into string default is ,
//console.log(newArr)


// Slice , splice

//console.log("A", myArr)

const myn1 = myArr.slice(1,3) // 3 is excluded 
//console.log(myn1)

// splice make permanent changes to the original array while slice can't
const myn2 = myArr.splice(1,3) // 3 is included
// console.log(myn2)
// splice part has been removed from the original array
// console.log("B", myArr)

const marvelheroes = ["thor","Ironman","spiderman"]
const dc = ["superman","flash","batman"]

marvelheroes.push(dc) // add other array as a single element in marvel array
//console.log(marvelheroes)

// to access the element in dc array inside the marvel array we use [][]
//console.log(marvelheroes[3][2])// batman


const all = marvelheroes.concat(dc)
console.log(all)

//other way to concatenate
//More useful as we can combine more than two array while using concat we can only combine 2 array
const all_new = [...marvelheroes,...dc]
console.log(all_new)

const another_arr = [1,2,3,[4,5,6],7,[6,7,[4,,5]]]

// make nested array elements in single array elements 
// flat => make all elements in single array and take number of the depth or number subarrays in it
const real_another_arr = another_arr.flat(Infinity) // here we have infinity as input as with we can cator any no. of depths
//console.log(real_another_arr)


// whenever we need to do datascrap
// it means whenever we need to take data from a site it comes in form of node or object but you need it in array
console.log(Array.isArray("Hitesh")) // returns a bool 
console.log(Array.from("123")) // from => make an iterable object in array
console.log(Array.from("hitesh"))
console.log(Array.from({name: "hitesh"})) // need to tell if value to make array or the keys
// if it is not able to make an array it will always return an empty array

let score1=100
let score2=200
let score3=200
// of => returns a new array from a set of elements
console.log(Array.of(score1,score2,score3))
