// question 1
// shifting page to url
let num = +prompt("enter a num")
if(num > 4){
    location.href = "https://google.com"
}
else{
    console.log("enter a valid num")
} 

// question 2
// changing background color
let color = prompt("enter a color name")
document.body.style.background = `${color}`
