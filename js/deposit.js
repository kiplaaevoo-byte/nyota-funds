const form = document.getElementById("depositForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

let amount=Number(document.getElementById("amount").value);

let method=document.getElementById("method").value;

let user=JSON.parse(localStorage.getItem("nyotaUser"));

let transactions=JSON.parse(localStorage.getItem("transactions"))||[];

user.balance+=amount;

localStorage.setItem("nyotaUser",JSON.stringify(user));

transactions.push({

date:new Date().toLocaleDateString(),

type:"Deposit",

amount,

method,

status:"Completed"

});

localStorage.setItem("transactions",JSON.stringify(transactions));

alert("Deposit Successful");

window.location="dashboard.html";

});