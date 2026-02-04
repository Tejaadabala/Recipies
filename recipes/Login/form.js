document.getElementById("formContainer").addEventListener("submit",function date(e){
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let mobile = document.getElementById("mobile").value;
    let errorMail=document.getElementById("errorMail");
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordPattern = /(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&]).{8,}$/;
    let phonePattern = /^[0-9]{10}$/;
    if(!emailPattern.test(email)){
        // alert("Enter a valid Email!");
        errorMail.textContent="Invalid Email.."
        return;
    }
    if(!passwordPattern.test(password)){
        errorPassword.textContent="Password is not matching with the pattern";
        return;
    }
    if(!phonePattern.test(mobile)){
        errorPhno.textContent="Phone Number is Invalid!";
        return;
    }
    // console.log(name);
    // console.log(email);
    // console.log(password);
    // console.log(mobile);
    let userData = {
        name: name,
        email: email,
        mobile: mobile,
        password: password
    };
    console.log(userData);
    localStorage.setItem("userData",JSON.stringify(userData));
    alert("Registration Successfull...!");
    window.location.href="./login.html"
})