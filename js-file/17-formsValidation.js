function FormValidation(){
    var X = document.forms["siteForm"]["FirstName"].value;
    if(X==""){
        alert("Please Enter Name: ");
        return false;
    }
}