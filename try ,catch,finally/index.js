
// try is used to try to fetch the data 
// but if the data will not fetch it will not show error bcz we use catch so it will show error in console
// finally  will run in all cases even if there is error in try or an error in catch



try {
      Asfand
}
catch (error) {
    console.log(error)
    console.log(error.message) // it will show the error msg only
    console.log(error.stack)
}
finally{
    console.log("hello")
}