
// ========================================
// 1. AUTOMATIC SLIDESHOW
// ========================================

let slideIndex = 0;

function showSlides() {

    // Get all slideshow images
    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to next slide
    slideIndex++;

    // Return to first slide when reaching the end
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Automatically change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


// ========================================
// 2. VOLUNTEER REGISTRATION PROGRESS BAR
// ========================================

let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const message = document.getElementById("message");

// Update progress bar
function updateProgress() {

    progressBar.style.width = progress + "%";
    progressBar.textContent = progress + "%";

    // Check whether registration is full
    if (progress >= 100) {

        message.textContent = "Registration full!";
        joinButton.disabled = true;

    } else {

        message.textContent = "";
        joinButton.disabled = false;
    }
}

// Join button
joinButton.addEventListener("click", function () {

    if (progress < 100) {

        progress += 10;

        if (progress > 100) {
            progress = 100;
        }

        updateProgress();
    }

});

// Reset button
resetButton.addEventListener("click", function () {

    progress = 0;

    updateProgress();

});


// ========================================
// 3. FAQ COLLAPSIBLE SECTIONS
// ========================================

const buttons = document.querySelectorAll(".collapsible");

// Add click event to every FAQ button
buttons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        // Get the answer belonging to this button
        const panel = this.nextElementSibling;

        // Toggle answer independently
        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";

        }

    });

});
