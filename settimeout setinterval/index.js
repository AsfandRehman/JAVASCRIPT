// setTimeout means delay after loading the page
// 5000 means in milisecond (5s)


let a = setTimeout(function() {
    alert("hello")
}, 5000)

let b = prompt("do you want to set the time(yes or no)")
if("n" == b) {
    clearTimeout(a)
}

////////////////////


// with multiple values


const sum = (c,d,e) => {
    console.log("yes i am running" + (c+d+e))
    c+d
}
setTimeout(sum,2000,1,3,6)

// setInterval it will run again and again with given time period

let f = setInterval(function() {
    alert("hello")
}, 5000)

clearInterval(f)