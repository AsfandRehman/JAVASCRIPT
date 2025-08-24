// first child

let a = console.log(document.body.firstChild)
// result will be div

// last child

console.log(document.body.firstChild)
// result will be script

// child nodes

console.log(document.body.childNodes)
// it shows all childs

// siblings

console.log(document.body.firstChild.nextSibling)

// it shows next sibling
// same in previous sibling

// Parent

console.log(document.body.firstChild.parentNode)
// all parents

console.log(document.body.firstChild.parentElement)
// shows its parent


// only call elements child
console.log(document.body.firstElementChild)

console.log(document.body.lastElementChild)

console.log(document.body.firstElementChild.nextElementSibling)

const colorchange = () => {
    document.body.firstElementChild.style.background = "red"
}

// write colorchnage() on console to see color
