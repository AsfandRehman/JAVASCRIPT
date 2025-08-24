// cookies are used to store data in server
// like usernames


document.cookie = 'name = asfand'
document.cookie = 'name2 = amaan'

console.log(document.cookie)

document.cookie = "name3 = haras"

console.log(document.cookie)

let key = prompt("enter your key")
let value = prompt("enter your value")

// document.cookie = `${key} = ${value}`

console.log(document.cookie)

// but if we ues semicolon ; in any prompt, the value will be removed automatically

// so we use encodeURIComponent to solve this

// then use decodeURI

document.cookie = `${encodeURIComponent(key)} = ${encodeURIComponent(value)}`

console.log(document.cookie)