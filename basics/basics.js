const number=1
let name="yash"
var value=2
/*prefer not to use var 
bcz of issue in block scope and function scope
*/
let state
hello="world" // not a good of declaring but works in javascript as it can store it on its own
console.log(hello)
console.log(name, value)
console.table([name,value,number])
console.log(state) // undefined
"use strict" // treat all js code as newer versions

//javascript is a loosely typed language
//it can change the data type of a variable

//*************Key Concepts to Remember*************//
// JavaScript is dynamically typed - variables can hold different types
// It's case-sensitive
// Statements can end with semicolons (optional but recommended)
// Everything in JavaScript is an object (except primitives)
// Functions are first-class citizens (can be passed as arguments)


//*********MEMORY IN JAVASCRIPT**************//

//stack -> primitive
//heap -> non-primitive
//we get a copy of the value from the stack 
//we get a reference from the heap


//*************Stack Memory*************//
// Definition: Stack is a fixed-size, ordered memory that operates in a Last-In-First-Out (LIFO) manner
// What's Stored:
// Primitive data types (String, Number, Boolean, Undefined, Null)
// References to objects/arrays stored in the heap
// Characteristics:
// Fast access (fixed size allocation)
// Automatic memory management
// Limited in size
// Static memory allocation
// Memory is cleaned up automatically when function execution is complete


//*************Heap Memory*************//
// Definition: Heap is a dynamic memory that operates in a Last-In-First-Out (LIFO) manner
// What's Stored:
// Objects, arrays, functions, and other complex data structures
// Characteristics:
// Dynamic memory allocation
// No automatic memory cleanup
// Can grow in size
// Memory is not cleaned up automatically

//**Key Differences**//
// Access Speed:
// Stack: Faster (direct access)
// Heap: Slower (requires dereferencing)
// Memory Allocation:
// Stack: Fixed size, static
// Heap: Dynamic size, flexible
// Memory Management:
// Stack: Automatic
// Heap: Managed by garbage collector
// Organization:
// Stack: Well-organized, LIFO
// Heap: Less organized, can be fragmented