function MyFunction() {
    var a, b, c;
    a = 10;
    b = 20;
    c = a * b;
    alert(c);
}

var x = function (a, b) { return a + b }
var c = x(4, 6)
console.log(c)

// not recomended
var my = new Function("a", "b", "return a*b");
var a1 = my(4, 2)
console.log(a1);


// after load this function is starting runing whiout calling
// (function(){
//     alert("run .....")
// })();

// arrow functions
var sum2 = (a, b) => a + b;
// alert(sum2(7, 8))

// arrow functions another type
const sum3 = (x,y) => {return x*y};
