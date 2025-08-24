// Asynchronous function are those who start with a given time like set timeout

// callbacks

function loadscript(src,callback) {
    var script = document.createElement("script")
    script.src = src
    script.onload =function() {
        console.log("loaded script with src:" + src)
        callback(src)
    }
    document.body.appendChild(script)
}

function hello(src) {
    alert("hello world" + src)
}
function goodmorning(src) {
    alert("good morning" + src)
}

loadscript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" , goodmorning)