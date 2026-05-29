// Loader

window.addEventListener("load", function(){

const loader=document.getElementById("loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},500);

}

});

// Dark Mode

const darkBtn=document.getElementById("darkModeBtn");

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark-mode");

}

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

localStorage.setItem("theme","dark");

}else{

localStorage.setItem("theme","light");

}

});

}

// Typing Effect

const text="Find Your Dream Internship";

let i=0;

function typingEffect(){

const typing=document.getElementById("typing");

if(typing){

if(i<text.length){

typing.innerHTML+=text.charAt(i);

i++;

setTimeout(typingEffect,100);

}

}

}

typingEffect();

// Counter

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

counter.innerText="0";

const updateCounter=()=>{

const target=+counter.getAttribute("data-target");

const current=+counter.innerText;

const increment=target/100;

if(current<target){

counter.innerText=`${Math.ceil(current+increment)}`;

setTimeout(updateCounter,30);

}else{

counter.innerText=target;

}

};

updateCounter();

});

// Search

const searchInput=document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",function(){

const value=searchInput.value.toLowerCase();

const cards=document.querySelectorAll(".internship-card");

cards.forEach(card=>{

if(card.textContent.toLowerCase().includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

// Apply Buttons

const applyBtns=document.querySelectorAll(".applyBtn");

applyBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.innerHTML="Applying...";

btn.disabled=true;

setTimeout(()=>{

btn.innerHTML="Apply Now";

btn.disabled=false;

alert("Application Submitted Successfully!");

},1200);

});

});

// Save Jobs

const saveBtns=document.querySelectorAll(".saveBtn");

let savedJobs=localStorage.getItem("savedJobs") || 0;

saveBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

savedJobs++;

localStorage.setItem("savedJobs",savedJobs);

updateSavedCount();

alert("Job Saved Successfully");

});

});

function updateSavedCount(){

const savedCount=document.getElementById("savedCount");

if(savedCount){

savedCount.innerText=savedJobs;

}

}

updateSavedCount();

// Register

const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value;

const email=document.getElementById("email").value;

const phone=document.getElementById("phone").value;

const skills=document.getElementById("skills").value;

const password=document.getElementById("password").value;

const confirmPassword=document.getElementById("confirmPassword").value;

if(password.length<6){

alert("Password should contain minimum 6 characters");

return;

}

if(password!==confirmPassword){

alert("Passwords do not match");

return;

}

const user={

name:name,
email:email,
phone:phone,
skills:skills,
password:password

};

localStorage.setItem("user",JSON.stringify(user));

alert("Registration Successful");

window.location.href="index.html";

});

}

// Email Check

const emailInput=document.getElementById("email");

if(emailInput){

emailInput.addEventListener("blur",function(){

const email=emailInput.value;

const msg=document.getElementById("emailMsg");

msg.innerHTML="Checking email...";

msg.style.color="orange";

setTimeout(()=>{

if(email==="admin@gmail.com"){

msg.innerHTML="Email already exists";

msg.style.color="red";

}else{

msg.innerHTML="Email available";

msg.style.color="green";

}

},1000);

});

}

// Toggle Password

function togglePassword(){

const password=document.getElementById("password");

if(password.type==="password"){

password.type="text";

}else{

password.type="password";

}

}

// Toggle Login Password

function toggleLoginPassword(){

const password=document.getElementById("loginPassword");

if(password.type==="password"){

password.type="text";

}else{

password.type="password";

}

}

// Login

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("loginEmail").value;

const password=document.getElementById("loginPassword").value;

const storedUser=JSON.parse(localStorage.getItem("user"));

if(

storedUser &&
storedUser.email===email &&
storedUser.password===password

){

alert("Login Successful");

window.location.href="dashboard.html";

}else{

alert("Invalid Email or Password");

}

});

}

// Profile

const storedUser=JSON.parse(localStorage.getItem("user"));

const profileName=document.getElementById("profileName");

const profileEmail=document.getElementById("profileEmail");

const profileSkills=document.getElementById("profileSkills");

if(storedUser && profileName){

profileName.innerText=storedUser.name;

profileEmail.innerText=storedUser.email;

profileSkills.innerText=storedUser.skills;

}

// Navbar Shadow

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(navbar){

navbar.classList.toggle("shadow",window.scrollY>50);

}

});

// Top Button

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(topBtn){

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

});

if(topBtn){

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

}