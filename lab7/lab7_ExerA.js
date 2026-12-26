// EcoKampus Volunteer Day JavaScript

// Automatic slideshow: each slide is displayed for three seconds.
let slideIndex = 0;
function showSlides() {
  const slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  // HTML collection indexes begin at zero.
  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = "block";
  }
  // Pass the function itself to setTimeout.
  setTimeout(showSlides, 3000);
}
showSlides();

// Volunteer registration progress.
let progress = 0;
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const progressContainer = document.getElementById("progress-container");
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const fullMessage = document.getElementById("full-message");

function updateProgress() {
  progressBar.style.width = progress + "%";
  progressText.textContent = progress + "% registered";
  progressContainer.setAttribute("aria-valuenow", progress);
  if (progress >= 100) {
    fullMessage.textContent = "Registration full!";
    joinButton.disabled = true;
  } else {
    fullMessage.textContent = "";
    joinButton.disabled = false;
  }
}

// Add 10% for each Join click, up to 100%.
joinButton.addEventListener("click", function () {
  if (progress < 100) {
    progress = Math.min(progress + 10, 100);
    updateProgress();
  }
});

// Reset registration progress.
resetButton.addEventListener("click", function () {
  progress = 0;
  updateProgress();
});

// Each FAQ button toggles only its own answer.
const faqButtons = document.querySelectorAll(".collapsible");
faqButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const panel = button.nextElementSibling;
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    panel.classList.toggle("open", !isOpen);
    button.querySelector("span").textContent = isOpen ? "+" : "−";
  });
});
