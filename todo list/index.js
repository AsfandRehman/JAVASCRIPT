submit.addEventListener("click", (e)=> {
    e.preventDefault()
    let titlec = title.value
    let descc = desc.value
    localStorage.setItem("todo", JSON.stringify([titlec, descc]))
    console.log(e)
    todo.innerHTML = `<h1> ${titlec} </h1> <h4> ${descc} </h4>`
    title.value = ""
    desc.value = ""
})

deleteBtn.addEventListener("click", (e)=> {
    e.preventDefault()
    localStorage.removeItem("todo")
    todo.innerHTML = ""
})