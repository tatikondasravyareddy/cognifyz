
function validateForm(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === ""){
        document.getElementById("message").innerHTML =
        "Please enter your name";
        return false;
    }

    if(email === ""){
        document.getElementById("message").innerHTML =
        "Please enter your email";
        return false;
    }

    document.getElementById("message").innerHTML =
    "Form Submitted Successfully";

    return false;
}