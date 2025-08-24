
// closures are imp for interviews
// closures are functions which are binded with each other
// its also called lexical environment



// function init() {
//   var name = 'Mozilla'; // name is a local variable created by init
//   function displayName() {
//     // displayName() is the inner function, a closure
//     console.log(name); // use variable declared in the parent function
//   }
//   name = "Harry"
//   return displayName;
// }
// let c = init();
// c()

// in below code the result will be "harry" bcz the variable changed after calling it



// another advance example


function returnFunc() {
    const x = () => {
      let a = 1
      console.log(a)
      const y = () => {
        // let a = 2
        console.log(a)
        const z = () => {
          // let a = 3
          console.log(a)
        }
        z()
      }
      a = 999
      y()
    }
    return x
  }
  
  let a = returnFunc()
  a()

  // in below statement the result will be "1", "999", "999"  bcz we changed the variables before calling them
  
  