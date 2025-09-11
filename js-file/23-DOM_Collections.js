var myCollection = document.getElementsByTagName('p');
document.getElementById('demo').innerHTML = myCollection[1].innerHTML;
//  alert(myCollection.length)

function myFun() {
    for (i in myCollection) {
        myCollection[i].style.color = 'red';
    }
}