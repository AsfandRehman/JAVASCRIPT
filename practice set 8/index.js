


// practice set 8
// hackerman


let a = [
    "initializing hacking tool",
    "connecting to facebook",
    "connecting to server 1",
    "connection failed",
    "connecting to server 2",
    "connected successfully",
    "username Asfand",
    "trying brute force",
    "200k password tries",
    "match not found",
    "another 200k password tries",
    "match not found",
    "another 200k password tries",
    "match found",
    "accessing Account",
    "hack successfully"
]

const sleep = async (seconds)=> {
       return new Promise((resolve, reject)=> {
        setTimeout(() => {
            resolve(true)
        }, seconds * 1000);
       })
}

const showHack = async (message)=> {
    await sleep(2)
    console.log(message)
    text.innerHTML = text.innerHTML + message + "<br>" 
}

(async ()=> {
    for(let i=0; i<a.length; i++) {
        await showHack(a[i])
    }
})()