function changeText(id) {
    id.innerHTML = "Oooooops !!!!!!"
}

function displayDate() {
    document.getElementById('demo').innerHTML = Date();
}


document.getElementById("myBtn").onclick = salamMasoud;

function salamMasoud() {
    alert("Hello Masoud Mapar")
}

function loadBody() {
alert("Body Loaded . . .")
}

function myFunction(){
    var element = document.getElementById('fname');
    element.value = element.value.toUpperCase();
}