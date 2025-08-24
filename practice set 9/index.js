

// question 1 
// viewing hello world in 2 seconds


const a = async (text, n = 2) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(text)
      }, 1000 * n)
    })
  }
  
  (
    async () => {
      let text = await a("Hello")
      console.log(text)
      text = await a("World")
      console.log(text)
    }
  )()
  
// question 2
// sum of numbers


  function sum(a, b, c) {
    return a + b + c
  }
  
  let x = [1, 3, 5]
  console.log(sum(...x));

// question 3
// IIFE method to view text after n seconds 

  (async () => {
    let text = await a("I am resolving after 1 second", 1)
    console.log(text)
    text = await a("I am resolving after 4 seconds", 4)
    console.log(text)
  }
  )()

// question 4
// simple interest calculator


  function simpleInterest(p, r, t) {
    return (p * r * t) / 100;
  }
  
  console.log(simpleInterest(100, 5, 1))