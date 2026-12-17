// Pantai Permai Resort JavaScript

// Display current year in footer
const yearElement = document.getElementById("footerYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Booking form validation
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();
        event.stopPropagation();

        if (!bookingForm.checkValidity()) {
            bookingForm.classList.add("was-validated");
            return;
        }

        bookingForm.classList.add("was-validated");

        const successAlert =
            document.getElementById("bookingSuccess");

        successAlert.classList.remove("d-none");

        successAlert.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        bookingForm.reset();
        bookingForm.classList.remove("was-validated");

    });
}

// Close mobile navigation after selecting a link
const navMenu = document.getElementById("mainNav");

if (navMenu) {

    navMenu.querySelectorAll(".nav-link").forEach(function(link) {

        link.addEventListener("click", function() {

            if (window.innerWidth < 992 &&
                navMenu.classList.contains("show")) {

                bootstrap.Collapse
                    .getOrCreateInstance(navMenu)
                    .hide();
            }

        });

    });

}

// Highlight active navigation section
const pageSections =
    document.querySelectorAll("header[id], main section[id]");

const navLinks =
    document.querySelectorAll(".navbar .nav-link");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    navLinks.forEach(function(link) {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    pageSections.forEach(function(section) {
        sectionObserver.observe(section);
    });

}