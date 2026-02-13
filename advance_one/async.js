console.log("Start")

setTimeout(function(){
    for(let i=0; i<1e9; i++){}
    console.log("task done");
}, 0)

for(let i=0;i<50;i++){}

console.log("End")

function greet(name){
    console.log("Hello " + name)
}

function greetsync(aap){
    let name = "hitesh"
    aap(name)
}

greetsync(greet)
