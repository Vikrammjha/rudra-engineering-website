let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(){

slides.forEach((slide)=>{
slide.style.display="none";
});

index++;

if(index > slides.length){
index = 1;
}

slides[index-1].style.display="block";

setTimeout(showSlide,3000);

}

showSlide();

function openForm(){

document.getElementById("profileForm").style.display="flex";

}

function closeForm(){

document.getElementById("profileForm").style.display="none";

}

function downloadProfile(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;

if(name=="" || email=="" || phone==""){

alert("Please fill all details");

return;

}

alert("Thank you! Your download will start.");

window.location.href="company-profile.pptx";

}