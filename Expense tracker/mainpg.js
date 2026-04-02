var currentSlide = 0;
var slides = document.querySelectorAll(".slide");
 
function nextSlide(){
    // remove active class from current slide
    slides[currentSlide].classList.remove("active");
 
    // go to next one
    currentSlide = currentSlide + 1;
 
    // add active class to show next slide
    slides[currentSlide].classList.add("active");
}
 
function startApp(){
    // taking user to main page
    window.location.href = "index1.html";
}