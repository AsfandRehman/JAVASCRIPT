

// regexr.com a website to set a regular expression
// imp for interviews

let b = /very/g
let a = "hello very of the very nice house very is here"
console.log(a.replace(b, "VERY"))

// the result will be
// hello VERY of the VERY nice house VERY is here
// if we dont use let b = /very/g it will replace only first very to VERY not all.
// explained on the website briefly.