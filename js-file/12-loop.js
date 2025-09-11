var names = ["Iman", "Ali", "Reza", "Masoud"];

var element = document.getElementById("loop");

var text  = "";

for(var i = 0; i<names.length; i++){
    text += names[i] + " <br>";
}
element.innerHTML = text;

// for (i = 0; i<=2; i++){
//     alert(i)
// }

// for(n in names){
//     alert(names[n]);
// }