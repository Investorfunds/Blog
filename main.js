// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Button Interaction
document.querySelector(".start-btn").addEventListener("click", () => {
  alert("Welcome! Free Trial experience coming soon 🚀");
});
