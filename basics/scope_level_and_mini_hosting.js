//*******scope level******//

// let a =10
// const b = 20
// var c = 30
let a= 40
// var is declared in global scope and again in block scope with same name so it will be overridden
if (true){ // block scope
    let a = 1
    const b = 2
    var c = 3
}
//console.log(a);
//console.log(b);
//console.log(c);


function one(){
    const username = "hitesh"
    function two(){         // both function have different stack 
        const website = "youtube"
        console.log(username);
    }
    //console.log(website); //it will throw error because it is out of scope
    two()// if comment it then function two will never run 
}

one()
//two()  it will throw error because it out of scope it must be called from one function only


if (true){
    const username = "hitesh"
    if (username === "hitesh"){
        const website = "youtube"
        console.log(username,website);
    }
    //console.log(website); //it will throw error because it is out of scope
}
//console.log(username); //it will throw error because it is out of scope

//***********************//

//********mini hosting********//

// console.log(addone(5)) it will run 
function addone(num){
    return num + 1
}

console.log(addone(5)) // it will run here



// console.log(addtwo(5)) here it will throw error because function is stored in a variable and it is not hoisted
const addtwo = function(num){
    return num + 2
}

console.log(addtwo(5))// it will run here 
