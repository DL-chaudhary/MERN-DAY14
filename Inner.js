// Object
const names={
    first_name:"kamal",
    last_name:"chaudhary"
}
console.log(names.first_name)

const ppp={
    first_name:"kamal",
    arr:["kamal","hari","Ram"]
}
console.log(ppp.arr[1])
console.log(ppp.arr.push("sita"))
console.log(ppp.arr)
console.log(ppp.arr.length)

const ppp={
    first_name:"kamal",
    arr:["kamal","hari","Ram"],
    obj2:{
        name:"gita",
        lastname:"chaudhary"
    },
    obj:()=>{
        return 2+2
    }
}
console.log(ppp.obj2.name)
console.log(ppp.obj2)




let hellow=true;
if(!hellow){
    console.loig("first")
}
else{
    console.log("it second part")
}

let mark=60;
if(mark>90 && mark<=100){
    console.log("A+")
}
else if(mark>80 && mark<=90){
    console.log("A")
}
else if(mark>70 && mark<=80){
    console.log("B+")
}
else if(mark>60 && mark<=70){
    console.log("C")
}
else{
    console.log("Fail")
}

// for shortcut using ternary operator
let mark=98
const res=(mark>90)?"pass":"fail"
console.log(res)
const res=(mark>90 && mark<100)?"A+":(mark>80 && mark<90)?"B+"

// Loop
let value=0;
for(let i=0;i<10; i++){
    value=value+i
}
console.log(value)

// For of loop in ARRAY
const arr=[1,2,3,4,5,6,7,8,9]
for(let x of arr){
    console.log(x+)
}

// for in loop. it is mostly used in object
const obj={
    first_name:"kamal",
    last_name:"chaudhary"
}
for(let x in obj){
    console.log(obj[x])
}