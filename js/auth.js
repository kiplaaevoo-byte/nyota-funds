// REGISTER

const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",(e)=>{

e.preventDefault();

const fullname=document.getElementById("fullname").value;

const email=document.getElementById("email").value;

const phone=document.getElementById("phone").value;

const password=document.getElementById("password").value;

const confirm=document.getElementById("confirmPassword").value;

if(password!==confirm){

alert("Passwords do not match");

return;

}

const user={

fullname,

email,

phone,

password,

balance:0

};

localStorage.setItem("nyotaUser",JSON.stringify(user));

alert("Registration Successful!");

window.location.href="login.html";

});

}



// LOGIN

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",(e)=>{

e.preventDefault();

const email=document.getElementById("loginEmail").value;

const password=document.getElementById("loginPassword").value;

const user=JSON.parse(localStorage.getItem("nyotaUser"));

if(!user){

alert("No account found.");

return;

}

if(email===user.email && password===user.password){

localStorage.setItem("loggedIn","true");

window.location.href="dashboard.html";

}else{

alert("Invalid Email or Password");

}

});

}