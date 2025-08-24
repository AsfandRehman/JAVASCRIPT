// console methods
console.assert(5>53)
// it  shows assertion failed
// but if 
console.assert(55>53)
// it shows undefined means this is true


console.error("the program shows an error")
// error sign displays

console.warn("dont open the file")
// shows a warning msg

console.info("please pass this information")
// shows a info msg

a = {1: "ali", 2: "imran", 3: "nouman"}
console.table(a)
// displays a table with data

console.time("a1")
// starts time of a1
console.timeEnd("a1")
// end the time and show the speed


console.time("forloop")
for(let i=0;i<5;i++){
    console.log("hello")
}
console.timeEnd("forloop")

console.time("forloop2")
let i=0;
while(i<5){
    console.log("hello")
    i++;
}
console.timeEnd("forloop2")