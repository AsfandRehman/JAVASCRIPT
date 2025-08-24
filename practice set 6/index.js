// question 1
// changing color of first list element


document.getElementsByTagName("nav")[0].firstElementChild.style.color = "black"


// question 2
// changing color of all li elements to diff colors


document.getElementsByTagName("nav")[0].firstElementChild.nextElementSibling.style.color = "blue"
document.getElementsByTagName("nav")[0].lastElementChild.style.color = "green"


// question 3
// changing background of li elements

// first we make it an array so we use array.from


Array.from(document.getElementsByTagName("li")).forEach(element => {
    element.style.background = "red"
});
