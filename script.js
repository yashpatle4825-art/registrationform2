const scriptURL = "https://script.google.com/macros/s/AKfycbwpvdcIHdOSv6HHdIsjr1-lxV99_L4BaDe24v07_G_91DlQOpnWLk-FRWobjeuE3Da4Nw/exec";

document.getElementById("registrationForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let dob = document.getElementById("dob").value;
let gender = document.querySelector('input[name="gender"]:checked');
let address = document.getElementById("address").value;
let password = document.getElementById("password").value;

if(!gender){
alert("Please select gender");
return;
}

let data = {
name:name,
email:email,
phone:phone,
dob:dob,
gender:gender.value,
address:address,
password:password
};

fetch(scriptURL,{
method:"POST",
body:JSON.stringify(data)
})
.then(res => res.text())
.then(data=>{
document.getElementById("msg").innerHTML="Registration Successful!";
document.getElementById("registrationForm").reset();
})
.catch(err=>console.log(err));

});