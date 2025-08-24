let a = document.getElementsByTagName("div")[0]

let div = document.createElement('div')
div.innerHTML = '<h1> HELLO WORLD </h1>'


// insert element

a.append(div)

// it will insert hello world at end of div

a.prepend(div)

// it will insert hello world at first of div 

a.before(div)

// show before the div

a.after(div)

// show after the div

a.replaceWith(div)

// it will replace hello world with the div containing class = container