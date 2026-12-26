// 1. Update the footer copyright year automatically.
document.getElementById("currentYear").textContent = new Date().getFullYear();

// 2. Close the mobile navbar after a navigation link is selected.
const navMenu = document.getElementById("mainNav");
const navLinks = document.querySelectorAll("#mainNav .nav-link");
navLinks.forEach(function(link){
  link.addEventListener("click",function(){
    if(window.innerWidth < 992 && navMenu.classList.contains("show")){
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});

// 3. Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){
      navLinks.forEach(function(link){
        link.classList.toggle("active",link.getAttribute("href")==="#" + entry.target.id);
      });
    }
  });
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(function(section){observer.observe(section);});

// 4. Validate the booking form and display a success alert.
const bookingForm = document.getElementById("bookingForm");
const successAlert = document.getElementById("successAlert");
bookingForm.addEventListener("submit",function(event){
  event.preventDefault();event.stopPropagation();
  if(!bookingForm.checkValidity()){
    bookingForm.classList.add("was-validated");successAlert.classList.add("d-none");return;
  }
  bookingForm.classList.add("was-validated");
  successAlert.classList.remove("d-none");
  bookingForm.reset();bookingForm.classList.remove("was-validated");
});
