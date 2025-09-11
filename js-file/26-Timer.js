function myFunction() {
    alert("Hello world ...!")
}

function clock() {
    var d = new Date();
    document.getElementById('demo').innerHTML = d.toLocaleString();
}

varmyTimer = setInterval(clock, 1000)
