window.addEventListener("load", function () {
  window.scrollTo(0, 0);
  history.replaceState(null, null, window.location.pathname); // remove hash
});


function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

function closeMenu() {
  document.getElementById("navLinks").classList.remove("active");
}


/* Pagination */
document.addEventListener("DOMContentLoaded", function () {
  const itemsPerPage = 8; 
  const productGrid = document.getElementById("productGrid");
  const products = Array.from(productGrid.getElementsByClassName("product-card"));
  const pagination = document.getElementById("pagination");

  let currentPage = 1;
  const totalPages = Math.ceil(products.length / itemsPerPage);

  function showPage(page, doScroll = false) {
    currentPage = page;
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    products.forEach((item, index) => {
      item.style.display = index >= start && index < end ? "block" : "none";
    });

    renderPagination();

    if (doScroll) {  
      const section = document.getElementById("collections");
      const topPos = section.getBoundingClientRect().top + window.scrollY - 20;

      window.scrollTo({
        top: topPos,
        behavior: "smooth",
      });
    }
  }

  function renderPagination() {
    pagination.innerHTML = "";

    // Prev button
    if (currentPage > 1) {
      const prevBtn = document.createElement("button");
      prevBtn.textContent = "Prev";
      prevBtn.addEventListener("click", () => showPage(currentPage - 1, true));
      pagination.appendChild(prevBtn);
    }

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;
      btn.className = i === currentPage ? "active" : "";
      btn.addEventListener("click", () => showPage(i, true));
      pagination.appendChild(btn);
    }

    // Next button
    if (currentPage < totalPages) {
      const nextBtn = document.createElement("button");
      nextBtn.textContent = "Next";
      nextBtn.addEventListener("click", () => showPage(currentPage + 1, true));
      pagination.appendChild(nextBtn);
    }
  }

  // Initial load: show first page without scrolling
  showPage(1, false);
});



// footer year changing
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("year").textContent = new Date().getFullYear();
});
// Cart functionality
let cart = [];
let cartCount = 0;
let cartTotal = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  cartCount++;
  cartTotal += price;

  document.querySelector(".cart-count").textContent = cartCount;

  // Show success animation
  const button = event.target;
  const originalText = button.textContent;
  button.textContent = "Added!";
  button.style.background = "#28a745";

  setTimeout(() => {
    button.textContent = originalText;
    button.style.background = "";
  }, 1000);

  updateCartDisplay();
}

function updateCartDisplay() {
  const cartItems = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");

  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
                    <span>${item.name}</span>
                    <span>$${item.price}</span>
                    <button onclick="removeFromCart(${index})" style="background: #dc3545; color: white; border: none; padding: 0.25rem 0.5rem; border-radius: 5px; cursor: pointer;">Remove</button>
                `;
    cartItems.appendChild(cartItem);
  });

  cartTotalEl.textContent = `Total: $${cartTotal}`;
}

function removeFromCart(index) {
  const item = cart[index];
  cartTotal -= item.price;
  cart.splice(index, 1);
  cartCount--;

  document.querySelector(".cart-count").textContent = cartCount;
  updateCartDisplay();
}

function toggleCart() {
  const modal = document.getElementById("cartModal");
  modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Create WhatsApp message
  let message =
    "Hello! I'm interested in purchasing the following items from Luxe Jewels:\n\n";

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} - ${item.price}\n`;
  });

  message += `\nTotal: ${cartTotal}\n\n`;
  message +=
    "Please let me know about availability and shipping details. Thank you!";

  // Encode the message for URL
  const encodedMessage = encodeURIComponent(message);

  // Replace with your WhatsApp business number (include country code without + sign)
  const whatsappNumber = "918848184825"; // Replace with your actual WhatsApp business number

  // Create WhatsApp URL
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  // Reset cart after sending to WhatsApp
  cart = [];
  cartCount = 0;
  cartTotal = 0;
  document.querySelector(".cart-count").textContent = "0";
  updateCartDisplay();
  toggleCart();
}

// Form submission
function submitForm(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const name = formData.get("name");

  alert(
    `Thank you, ${name}! We've received your message and will get back to you within 24 hours.`
  );

  event.target.reset();
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.98)";
    header.style.boxShadow = "0 5px 30px rgba(0,0,0,0.15)";
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.1)";
  }
});

// Close cart when clicking outside
document.getElementById("cartModal").addEventListener("click", function (e) {
  if (e.target === this) {
    toggleCart();
  }
});

// Product card animations on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe product cards
document.addEventListener("DOMContentLoaded", () => {
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });
});

// contact us
function submitForm(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const message = formData.get("message");

  // Create WhatsApp message with contact form details
  let whatsappMessage = `Hello! I'm ${name} and I'd like to get in touch with Luxe Jewels.\n\n`;
  whatsappMessage += `📧 Email: ${email}\n`;

  if (phone) {
    whatsappMessage += `📞 Phone: ${phone}\n`;
  }

  whatsappMessage += `\n💬 Message:\n${message}\n\n`;
  whatsappMessage += `Please get back to me at your earliest convenience. Thank you!`;

  // Encode the message for URL
  const encodedMessage = encodeURIComponent(whatsappMessage);

  // Replace with your WhatsApp business number (same as checkout)
  const whatsappNumber = "918848184825"; // Replace with your actual WhatsApp business number

  // Create WhatsApp URL
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  // Reset form after sending to WhatsApp
  event.target.reset();
}
