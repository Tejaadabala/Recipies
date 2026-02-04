document.getElementById("formContainer").addEventListener("submit",function date(e){
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let storedData = JSON.parse(localStorage.getItem("userData"));
    console.log(storedData);
    console.log(email);
    console.log(password);

    if (storedData.email===email && storedData.password===password){
    alert("Login Successfull...!");
    window.location.href="../web.html"
    }else{
        alert("Invalid Credentials!")
    }
})