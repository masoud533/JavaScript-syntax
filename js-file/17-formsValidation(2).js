function FormValidation() {
    var X, text;
    X = document.getElementById("FirstName").value;

    if (isNaN(X) || X < 1 || X > 150) {
        text = "Input Not Valid";
        document.getElementById('FormValidation').innerHTML = text;
    }
    else {
        text = "Input ok. ";
        document.getElementById('FormValidation').innerHTML = text;
        document.getElementById('FormValidation').style.color = "green";
    }

    
}

