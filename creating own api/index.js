// options object can be get from json placeholder website
// where you can create your own api by code written at the end

let createToDo = async ()=> {
let options = {
    method: "post",
    headers: {
        "content-type": "application/json"
    },
    body: JSON.stringify({
        title: "foo",
        body: "bar",
        userId: 1,
    })
}
let p = await fetch('https://jsonplaceholder.typicode.com/posts', options)
 let response = await p.json()
 return response
}

const mainFunc = async ()=> {
    let Todo = await createToDo()
    console.log(Todo)
}

mainFunc()




// fetch('https://jsonplaceholder.typicode.com/posts', options)
//      .then(response => response.json())
//      .then(json => console.log(json))