
/* 1. Login Form */
document.getElementById("loginForm").addEventListener("submit",
    function(event) {

        event.preventDefault();

        let username = document.getElementById("username").value;

        document.getElementById("loginMessage").textContent =
            "Welcome, " + username + "! Login successful.";

        document.getElementById("loginForm").reset();

    }
);


/* 2. Automatic Slideshow */

let images = [
    {
        src: "images/slide1.jpg",
        caption: "Creative Inspiration"
    },
    {
        src: "images/slide2.jpg",
        caption: "Beautiful Memories"
    },
    {
        src: "images/slide3.jpg",
        caption: "Explore New Ideas"
    }
];

let currentSlide = 0;

function showSlide() {

    document.getElementById("slideImage").src =
        images[currentSlide].src;

    document.getElementById("slideCaption").textContent =
        images[currentSlide].caption;

}

function changeSlide(direction) {

    currentSlide += direction;

    if (currentSlide >= images.length) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = images.length - 1;
    }

    showSlide();

}

/* Automatic slideshow every 3 seconds */
setInterval(function() {

    changeSlide(1);

}, 3000);


/* 3. Collapsible FAQ Section */

let questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        let answer = this.nextElementSibling;
        let symbol = this.querySelector("span");

        if (answer.style.maxHeight) {

            answer.style.maxHeight = null;
            symbol.textContent = "+";

        } else {

            answer.style.maxHeight =
                answer.scrollHeight + "px";

            symbol.textContent = "-";

        }

    });

});
