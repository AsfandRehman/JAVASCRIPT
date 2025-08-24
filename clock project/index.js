// clock project


/*
let a = new Date()
let h = a.getHours()
let m = a.getMinutes()
let s = a.getSeconds()
let d = a.getDate()
console.log(h,m,s,d)
*/


setInterval(()=> {
    let d = new Date()
    time.innerHTML = d
}, 1000)


// result will be
// Mon Oct 21 2024 20:27:56 GMT+0500 (Pakistan Standard Time)