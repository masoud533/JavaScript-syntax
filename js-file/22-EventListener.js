// document.getElementById('mtbtn').addEventListener("click",function(){
//     alert('hello world')
// })



// var x = document.getElementById('mtbtn');
// x.addEventListener("click", hiuser);
// x.addEventListener('click', someFunction)
// function hiuser(){
//     alert("hello Masoud Mapar")
// }
// function someFunction(){
//     alert("hello world")
// }


var x = document.getElementById('mtbtn');
x.addEventListener('mouseover',mOver);
x.addEventListener('mouseout',mOut);
x.addEventListener('click',mClick);

function mOver(){
    document.getElementById('demo').innerHTML += "Mouse over ! <br>";
}
function mOut(){  
    document.getElementById('demo').innerHTML += "Mouse out ! <br>";  
}
function mClick(){    
    document.getElementById('demo').innerHTML += "Mouse click    ! <br>";
}