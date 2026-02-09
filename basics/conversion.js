let score = "33abc"
console.log(typeof score)
console.log(typeof(score))

let num= Number(score)
console.log(typeof num)
console.log(num) // NaN 
// NaN is a special type

let s = null
console.log(typeof s) // object
let n=Number(s)
console.log(n) // 0

let b=undefined
console.log(typeof b) // undefined
let m=Number(b)
console.log(m) // NaN

let a=true
console.log(typeof a) // boolean true ->1 false ->0
let e= Number(a)
console.log(e) // 1

let c="yash"
console.log(typeof c) // string
let d=Number(c)
console.log(d) // NaN

//Boolean conversion
// 1 => true 0=> false
// "" => false "yash" => true

//*********operations************//

let value = 3
let negvalue = -value
console.log(negvalue) // -3

let str1 ="hello"
let str2 = " yash"
console.log(str1+str2)
console.log("1"+2)//12
console.log(1+"2")//12
console.log("1"+"2")//12
console.log("1"+2+2)//122
console.log(1+2+"2")//32
console.log(1+2+"2"+1)//321
console.log(1+2+"2"+1+1)//3211

console.log(+true)//1
console.log(+false)//0
console.log(+"")//0

// parseInt(string)
// parseInt(string, radix)
// radix is the base of the number system
console.log(parseInt("00123"))//123 leading zeroes are ignored
console.log(parseInt("  123.45"))//123 ignores the spaces
console.log(parseInt("123.45abc"))//123
console.log(parseInt("abc123"))//NaN
console.log(parseInt("123abc"))//123
console.log(parseInt("ff", 16));
// 255 (lower-case hexadecimal)
console.log(parseInt("123abc456"))//123
console.log(parseInt("-256abc"))//-256 signs are used

// parseFloat(string)
// parseFloat(string, radix)

console.log(parseFloat("  123"))//123 ignores the spaces
console.log(parseFloat("00123.4500"))//123.45 leading zeroes are ignored and trailing zeroes after decimal are ignored
console.log(parseFloat("123.45abc"))//123.45
console.log(parseFloat("abc123"))//NaN
console.log(parseFloat("123abc"))//123
console.log(parseFloat("-123.45abc"))//-123.45
