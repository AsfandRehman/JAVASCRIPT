

// fetch is used to get data from api means from any server
// json is a language to read it crearly


let a = fetch("https://goweather.herokuapp.com/weather/Curitiba")

a.then((value)=> {
    console.log(value.status)
    console.log(value.ok)
    return value.json()
}).then((value1)=> {
    console.log(value1)
})