//Immediately Invoked Function Expressions (IIFE)

// ()() first parentheses are used to create a function expression and the second parentheses are used to invoke the function immediately.
// it is named IIFE
(function hi() {
    console.log("This function is executed immediately!");
})();
// we need to put ; after parentheses, as scope will not end if we do not put ; after parentheses
// IIFE can also be used to create variables that are only accessible within the scope of the function.
// This is useful for avoiding variable name conflicts in larger codebases.

((name)=>{
    let secretVariable = `This is a secret! ${name}`;
    console.log(secretVariable);
})("yash");