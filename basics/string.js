let name = "yash";
let repocount = 50;

//console.log(name+" "+repocount) outdated ways

console.log(`Hello my name is ${name} and my repocount is ${repocount}`); // better way

//other way to declare the string
let gamename = new String(name);
console.log(gamename);
console.log(typeof gamename);
console.log(typeof name);
console.log(name[0]);
console.log(gamename.__proto__); //{}
console.log(gamename.length); //length func

//string methods
// uppercase and lowercase and CharAt
console.log(name.toUpperCase());
console.log(name.toLowerCase());
console.log(name.charAt(2)); // CharAt() takes index of the character to find the character

// indexOf() and lastIndexOf()
//The indexOf() method returns the index (position) of the first occurrence of a string in a string, or it returns -1 if the string is not found:
//Both methods accept a second parameter as the starting position for the search:
console.log(name.indexOf("h"));
//The lastIndexOf() method returns the index of the last occurrence of a specified text in a string:
console.log(name.lastIndexOf("h"));

//concat() and substring() and slice()
//substring() is similar to slice().
//The difference is that start and end values less than 0 are treated as 0 in substring().
//If you omit the second parameter, substring() will slice out the rest of the string.
const newString = gamename.substring(0, 2); // last value not included
console.log(newString); //syntax-> substring(start, end)

const name2 = gamename.concat(" singhal");
console.log(name2);

//substr() is similar to slice().
//The difference is that the second parameter specifies the length of the extracted part.
//If the first parameter is negative, the position counts from the end of the string.
const name3 = name2.substr(0, 3); // syntax-> substr(start, length)
console.log(name3);

const anotherString = gamename.slice(0, 2); // last value included
console.log(anotherString); // syntax-> slice(start, end)
// in slicing we can give negative values also which can iterate it from last
const newString1 = gamename.slice(-2);
console.log(newString1);

//trim() and replace() and includes() and startsWith() and endsWith() and split()
const newString2 = "   yash singhal  "; //user jab extra spaces ya character de deta h toh uske lie
console.log(newString2);
console.log(newString2.trim()); //trim() removes the extra spaces from the string
//The trimStart() method works like trim(), but removes whitespace only from the start of a string.
//The trimEnd() method works like trim(), but removes whitespace only from the end of a string.

const url = "https://yashsinghal.com/yash%20singhal";
console.log(url.replace("%20", "-"));
//The replace() method does not change the string it is called on.
//The replace() method returns a new string.
//The replace() method replaces only the first match
//To replace all matches, use a regular expression with a /g flag
//The replace() method is case sensitive.
let text = "Please visit Microsoft and Microsoft!";
let newText = text.replace(/Microsoft/g, "W3Schools");
console.log(newText);
console.log(url.includes("yash")); //to check that it contains a specific string or character
console.log(url.startsWith("https")); //to check that it starts with a specific string or character
console.log(url.endsWith("singhal")); //to check that it ends with a specific string or character
console.log(url.split("%"));

//charCodeAt() -> The charCodeAt() method returns the code of the character at a specified index in a string
// It returns UTF-16 code of the character at the specified index in a string
// Syntax: string.charCodeAt(index)
//CharAt() does not allow negative index while at() allows negative index
//charCodeAt() does not allow negative index while at() allows negative index
//at() it is more used
// if no character is found [] returns undefined while charAt() returns empty string
console.log(text.charCodeAt(5)); // 115
console.log(text.at(2)); //e


//The padStart() method pads a string from the start.
//It pads a string with another string (multiple times) until it reaches a given length.
let txt ="5" //syntax: padStart(length, string)
let padded = txt.padStart(4,"0")  //0005
console.log(padded)

//The padEnd() method pads a string from the end.
//It pads a string with another string (multiple times) until it reaches a given length.
//syntax: padEnd(length, string)

//The repeat() method returns a new string with a specified number of copies of the string it was called on.
//syntax: string.repeat(number)
// it does not change the original string
let txt1 = "Hello World! "
let repeated = txt1.repeat(3)
console.log(repeated) //Hello World! Hello World! Hello World!

//The includes() method returns true if a string contains a specified value.
//Otherwise it returns false.
//includes() is case sensitive
//syntax: string.includes(searchvalue, start)
console.log(txt1.includes("World")) //true
console.log(txt1.includes("world")) //false