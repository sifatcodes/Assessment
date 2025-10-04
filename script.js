// ======== MOBILE MENU TOGGLE =========

// Elements select
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuClose = document.getElementById("mobile-menu-close");
const mobileLinks = document.querySelectorAll(".mobile-link");

// Open menu
mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("-translate-x-full");
});

// Close menu
mobileMenuClose.addEventListener("click", () => {
  mobileMenu.classList.add("-translate-x-full");
});

// Close when clicking any menu link
mobileLinks.forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("-translate-x-full");
  });
});

// Optional: ESC key press to close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    mobileMenu.classList.add("-translate-x-full");
  }
});



  



// Auto carousle
// Simple auto-carousel
let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-item");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("hidden", i !== index);
  });
}

setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 4000);

showSlide(currentSlide);


// Contact Page
// Contact form validation
const form = document.querySelector("form");
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all required fields!");
  } else {
    alert("Form submitted successfully!");
    form.reset();
  }
});
