var x = 10;
var y = 15;

var lbl = document.getElementById("lblResult");

// lbl.innerHTML= x+y;
// lbl.innerHTML= x-y;
// lbl.innerHTML= x*y;
// lbl.innerHTML= x/y;

// x++; 
// x++;
// x--;
// x += y
lbl.innerHTML = x;

function sum(x, y){
    var num1 =parseInt( document.getElementById("num1").value);
    var num2 = parseInt(document.getElementById("num2").value);

    var sum = num1 + num2;
    lbl.innerHTML = sum;
}
