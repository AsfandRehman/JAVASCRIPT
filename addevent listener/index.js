// event listener is to perform multiple tasks at same time 
// means to remove something and add something

let a = function(e){
    alert("hello1")
    console.log(e.target)
    console.log(e)
}

let b = function(e){
    alert("hello2")
}
btn.addEventListener('click',a)
btn.addEventListener('click',b)


let x = prompt("what is your num")
if(x == 2){
    btn.removeEventListener('click',a)
}

// consolelog(e) shows all events 
// e should be any alphabet
// e.target shows the button