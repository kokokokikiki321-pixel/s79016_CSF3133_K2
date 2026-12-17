// TechZone Gadget Store JavaScript

// Create an empty shopping cart
const cart = [];

// Display current year
document.getElementById("storeYear").textContent =
    new Date().getFullYear();

// Get HTML elements
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const toastElement = document.getElementById("cartToast");
const toastMessage = document.getElementById("toastMessage");

// Create Bootstrap toast
const cartToast =
    bootstrap.Toast.getOrCreateInstance(toastElement);


// Update shopping cart
function updateCart() {

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        const emptyItem = document.createElement("li");

        emptyItem.className =
            "list-group-item text-secondary";

        emptyItem.textContent = "Your cart is empty.";

        cartItems.appendChild(emptyItem);

    } else {

        cart.forEach(function(item) {

            const listItem =
                document.createElement("li");

            listItem.className =
                "list-group-item d-flex justify-content-between";

            listItem.textContent = item.name;

            const price =
                document.createElement("strong");

            price.textContent =
                "RM " + item.price.toFixed(2);

            listItem.appendChild(price);

            cartItems.appendChild(listItem);

        });

    }

    // Calculate total price
    const total = cart.reduce(function(sum, item) {

        return sum + item.price;

    }, 0);

    cartTotal.textContent =
        "RM " + total.toFixed(2);

}


// Add products to shopping cart
document.querySelectorAll(".add-to-cart").forEach(
    function(button) {

        button.addEventListener("click", function() {

            const productName = button.dataset.name;

            const productPrice =
                Number(button.dataset.price);

            // Add product
            cart.push({
                name: productName,
                price: productPrice
            });

            // Update cart information
            updateCart();

            // Show notification
            toastMessage.textContent =
                productName + " added to your cart.";

            cartToast.show();

        });

    }
);


// Clear shopping cart
document.getElementById("clearCart")
    .addEventListener("click", function() {

        cart.length = 0;

        updateCart();

    });


// Contact form validation
const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();
    event.stopPropagation();

    if (!contactForm.checkValidity()) {

        contactForm.classList.add("was-validated");

        return;

    }

    contactForm.classList.add("was-validated");

    document.getElementById("contactSuccess")
        .classList.remove("d-none");

    contactForm.reset();

    contactForm.classList.remove("was-validated");

});


// Close mobile navigation after selecting a link
const storeNav = document.getElementById("storeNav");

storeNav.querySelectorAll(".nav-link").forEach(
    function(link) {

        link.addEventListener("click", function() {

            if (window.innerWidth < 992 &&
                storeNav.classList.contains("show")) {

                bootstrap.Collapse
                    .getOrCreateInstance(storeNav)
                    .hide();

            }

        });

    }
);