const mynums = [1, 2, 3, 4, 5]

// Filter: Create a new array with all elements that pass the test implemented by the provided function.
const newnums=mynums.filter((num) => num>2)//return new array here function is returning auto matically
//console.log(newnums)

const newnums2 = mynums.filter((num)=>{
    //nums>2// here function is not returning, in above code it return even if 
    //we write filter((num)=>(num>2)) it will also return automatically but this is not returning
    return num>2// here we are returning the value explicitly
})
 
//console.log(newnums2)//[3,4,5]

const books = [
    {
        title: 'book1',
        genre: 'fiction',
        published: 2020
    },
    {
        title: 'book2',
        genre: 'non-fiction',
        published: 2021
    },
    {
        title: 'book3',
        genre: 'fiction',
        published: 2022
    },
    {
        title: 'book4',
        genre: 'non-fiction',
        published: 2023
    },
    {
        title: 'book5',
        genre: 'fiction',
        published: 2024
    }
]

//const userbooks = books.filter((bk) => bk.genre === 'fiction')
const userbooks = books.filter((bk) => bk.published >2020)
// const userbooks = books.filter((bk) => {
//     return bk.genre === 'fiction' && bk.published > 2020 // here we are returning the value explicitly
// })
//console.log(userbooks)

// using map but here it will iterarte over all 
const newnum3  = mynums.map((num) => num+10)
//console.log(newnum3)//[11,12,13,14,15]

//chaining
const newnum4  = mynums.map((num) => num*10).map((num) => num+1).filter((num) => num>30) //the other map will take input the output of the first map
//console.log(newnum4)

const mytotal = mynums.reduce(function(acc,curr){// here acc is the accumulator and curr is the current value
//     console.log(acc,curr)// here it will print the value of acc and curr in each iteration
     return acc+curr
 },0)// here we are passing the initial value of acc as 0, if we do not pass it will take the first element of the array as initial value and start from the second element
//console.log(mytotal)

const mytotal2 = mynums.reduce((acc,curr) => acc+curr,0)
//console.log(mytotal2)

const shoppingcart = [
    {
        itemName: 'item1',
        price: 10,
    },
    {
        itemName: 'item2',
        price: 20,
    },
    {
        itemName: 'item3',
        price: 30,
    },
    {
        itemName: 'item4',
        price: 40,
    },
    {
        itemName: 'item5',
        price: 50,
    }
]

const price = shoppingcart.reduce((acc,item) => acc+item.price,0)
console.log(price)