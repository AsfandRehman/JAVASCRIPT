
// local storage used to save data in storage 
// it will not removed even if we open a new tab
// it has two storages first called "key" and second called "value"

let key = prompt("enter your key")
let value = prompt("enter your value")

localStorage.setItem(key, value)

console.log(`the key is ${key} and its value is ${localStorage.getItem(value)}`)

if(key == "red" || key == "blue") {
    localStorage.removeItem(key)
}
if(key == 0) {
    localStorage.clear()
}

// session storage will automatically removed when we opened a new tab
// less use

sessionStorage.setItem(key, value)