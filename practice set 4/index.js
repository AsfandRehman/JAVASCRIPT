// question 1

let a = [1,3,31,4,7]
let b = +prompt("enter a num")
a.push(b)
console.log(a)
// any number will add in the array

// question 2

let a1 = [1,3,31,4,7]
let b1;
do{
    b1 = prompt("enter a num")
    b1 = Number.parseInt(b1)
    a1.push(b1)
}while(b1 != 0);
console.log(a1)

// the loop will stop when we enter 0 