
// promise is that it will sure us to give outcome with given time or without given time
// .then() starts when the previous func completes its task that is why its called then
// catch is used to catch the error and resolve it


let p1 = new Promise((resolve, reject)=> {
    setTimeout(() => {
        resolve("promise 1")
    }, 3000);
})

p1.then((value)=> {
    console.log(value)
    let p2 = new Promise((resolve, reject)=> {
        setTimeout(() => {
            resolve("promise 2")
        }, 3000)
    })
        return p2
}).then((value)=> {
    console.log(value)
}).catch((error)=> {
    console.log("error is " + error)
})