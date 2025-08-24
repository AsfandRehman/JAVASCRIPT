// destruction of an array
// website very important (mdn docs destructuring)
 
var a = ["ali",22,"7th"]
var [name1,rollno,class1] = a
document.write([class1])

// we can also do this
var b1 = ["ali",22,"7th",32,45] // this can be more than 3 but not less than 3
var [name12,rollno1,class12, ...rest] = b1
document.write([class12])
console.log(name12,rollno1,class12,rest)
console.log(name12, rest)

let b2 = {a, b} = {a:1, b:3}
console.log(a, b)

// method to overwrite an object
let obj = {
    name5: "asfand",
    company: "ABC",
    address: "XYZ"
}
console.log({...obj, name5: "haras"})


// it will show 7th
// the down variable represent the upper variable

// CLONING EFFECT IN ARRAY
// it joins both arrays in singLE array

var b = [1,2,3]
var c = ["33","44"]
d = [...b,...c]
document.write(d)

// it will show 1,2,3,33,44

//UPDATING OF AN ARRAY

var e = ["ahmed","ali"]
e[1] = ["1","usman"]
document.write([e])

// it e[1] will replace in place of "ali"
// so result will be ahmed,1,usman


// short way to call a function

function abc() {
    console.log("hi")
}
// or
//const abc = function abc() {
  //  console.log("hi")
//}
// or
// const abc = () => {
  //  console.log("hi")
//}
// we can call function by using abc

// values before calling function are called arguments
// values which the user will give after function is called parameters
