let form = document.getElementById("registrationForm");

let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let mobile = document.getElementById("mobile");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");
let dob = document.getElementById("dob");
let city = document.getElementById("city");
let gender = document.getElementsByName("gender");
let terms = document.getElementById("terms");
let registerBtn = document.getElementById("registerBtn");
let strength = document.getElementById("strength");
let loader = document.getElementById("loader");
let successMsg = document.getElementById("successMsg");

function setError(input, message){
    input.classList.add("invalid");
    input.classList.remove("valid");
    input.nextElementSibling.innerHTML = message;


}

function setSuccess(input){
    input.classList.add("valid");
    input.classList.remove("invalid");
    input.nextElementSibling.innerHTML = "";
}
function checkName(){
    let namePattern = /^[A-Za-z ]+$/;

    if(fullname.value == "" || !namePattern.test(fullname.value)){
        setError(fullname, "Enter a valid name");
        return false;
    }
    else{
        setSuccess(fullname);
        return true;
    }
}
function checkEmail(){
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!emailPattern.test(email.value)){
        setError(email, "Enter a valid email address");
        return false;
    }
    else{
        setSuccess(email);
        return true;
    }
}
function checkMobile() {
    let mobilePattern = /^[0-9]{10}$/;

    if(!mobilePattern.test(mobile.value)){
        setError(mobile, "enter a 10-digit mobile number");
        return false;
    }
    else{
        setSuccess(mobile);
        return true;
    }

}
function checkPassword(){
    let passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    if(password.value.length<6){
        strength.innerHTML = " Weak Password";

    }
    else if(password.value.length<8){
        strength.innerHTML = " Medium Password";
    }
    else{
        strength.innerHTML = " Strong Password";
    }

    if(!passwordPattern.test(password.value)){
        setError(password, "Weak Password");
        return false;
    }
    else{
        setSuccess(password);
        return true;
    }
}
function checkConfirmPassword(){
    if(confirmPassword.value != password.value || confirmPassword.value ==""){
        setError(confirmPassword," Passwords do not Match");
        return false;
    }
    else{
        setSuccess(confirmPassword);
        return true;
    }
}
function checkGender(){
    let gender = document.getElementsByName("gender");
    for(let i=0; i<gender.length; i++){
         if(gender[i].checked){
            document.getElementById("genderError").innerHTML ="";
             return true;

         }    
    }
    document.getElementById("genderError").innerHTML = "select your gender";
    return false;
}
function checkDOB(){
    let birthYear = new Date(dob.value).getFullYear();
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;

    if(age<18){
        setError(dob, "Age must be greater than 18");
        return false;
    }
    else{
        setSuccess(dob);
        return true;
        }
}

function checkCity(){
    if(city.value ==""){
        setError(city, "select your city");
        return false;

    }
    else{
        setSuccess(city);
        return true;
    }
}
function checkTerms(){
    if(! terms.checked){
        document.getElementById("termsError").innerHTML = "Accept terms to continue";
        return false;
    }
    else{
        document.getElementById("termsError").innerHTML = "";
        return true;
    }
}

function checkForm() {
    if(checkName() && checkEmail() && checkMobile() && checkPassword() && checkConfirmPassword() && checkGender() && checkDOB() && checkCity() && checkTerms()){
         registerBtn.disabled = false;
    }
    else{
         registerBtn.disabled = true;
    }
}

fullname.addEventListener("blur", checkName);
email.addEventListener("blur", checkEmail);
mobile.addEventListener("blur", checkMobile);
password.addEventListener("keyUp", checkPassword);
confirmPassword.addEventListener("blur", checkConfirmPassword);
dob.addEventListener("blur", checkDOB);
city.addEventListener("change", checkCity);
terms.addEventListener("change", checkTerms);

fullname.addEventListener("blur", checkName);
form.addEventListener("input", checkForm);
for(let i=0; i<gender.length; i++){
        gender[i].addEventListener("change", checkForm);
    }
form.addEventListener("submit", function(e){
    e.preventDefault();
    loader.innerHTML = " Registering.....";

    let userData = {
        fullname: fullname.value,
        email : email.value,
        mobile : mobile.value,
        city : city.value

    };


    localStorage.setItem("user", JSON.stringify(userData));
    setTimeout(function(){
        loader.innerHTML = "";
        successMsg.innerHTML = "Registration Successfull!";
        form.reset();
       

    },2000);
});