function validateForm(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let message=document.getElementById("message").value;

if(name==""){
alert("Please Enter Your Name");
return false;
}

if(email==""){
alert("Please Enter Your Email");
return false;
}

if(phone==""){
alert("Please Enter Your Phone Number");
return false;
}

if(message==""){
alert("Please Enter Your Message");
return false;
}

alert("Thank You! Your message has been sent successfully.");

return true;

}