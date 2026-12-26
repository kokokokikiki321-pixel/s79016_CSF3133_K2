// TechZone Gadget Store JavaScript
// Array stores the products selected by the customer.
const cart = [];
const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast"));

// Refresh the cart badge, product list and total price.
function updateCart(){
  document.getElementById("cartCount").textContent=cart.length;
  const list=document.getElementById("cartItems");
  list.innerHTML="";
  if(cart.length===0){
    const empty=document.createElement("li");
    empty.className="list-group-item text-secondary";
    empty.textContent="Your cart is empty.";
    list.appendChild(empty);
  }else{
    cart.forEach(function(item){
      const li=document.createElement("li");
      li.className="list-group-item d-flex justify-content-between align-items-center";
      const name=document.createElement("span");name.textContent=item.name;
      const price=document.createElement("strong");price.textContent="RM "+item.price.toFixed(2);
      li.append(name,price);list.appendChild(li);
    });
  }
  const total=cart.reduce(function(sum,item){return sum+item.price;},0);
  document.getElementById("cartTotal").textContent="RM "+total.toFixed(2);
}

// Add product and show a Bootstrap toast message.
document.querySelectorAll(".add-to-cart").forEach(function(button){
  button.addEventListener("click",function(){
    const name=button.dataset.name;
    const price=Number(button.dataset.price);
    cart.push({name:name,price:price});
    updateCart();
    document.getElementById("toastMessage").textContent=name+" has been added to your cart.";
    toast.show();
  });
});

// Highlight the navbar link for the section in view.
const sections=document.querySelectorAll("main section[id],main header[id]");
const links=document.querySelectorAll("#storeNav .nav-link");
const observer=new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){
      links.forEach(function(link){
        link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id);
      });
    }
  });
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(function(section){observer.observe(section);});

// Close the collapsed menu after selecting a link on mobile.
const menu=document.getElementById("storeNav");
links.forEach(function(link){
  link.addEventListener("click",function(){
    if(window.innerWidth<992&&menu.classList.contains("show")){
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Validate the contact form and display a success message.
const form=document.getElementById("contactForm");
const success=document.getElementById("contactSuccess");
form.addEventListener("submit",function(event){
  event.preventDefault();event.stopPropagation();
  if(!form.checkValidity()){
    form.classList.add("was-validated");success.classList.add("d-none");return;
  }
  form.classList.add("was-validated");
  success.classList.remove("d-none");
  form.reset();form.classList.remove("was-validated");
});

// Set the current year and initialise cart display.
document.getElementById("storeYear").textContent=new Date().getFullYear();
updateCart();
