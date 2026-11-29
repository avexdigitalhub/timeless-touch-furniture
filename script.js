// Replace this with Timeless Touch Furniture's WhatsApp number.
const WHATSAPP_NUMBER = "234XXXXXXXXXX";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-product]').forEach(card => {
  card.addEventListener('click', () => {
    const interest = document.getElementById('interest');
    const product = card.dataset.product;
    [...interest.options].forEach(option => {
      if (option.text === product) interest.value = product;
    });
  });
});

document.getElementById("enquiryForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add Timeless Touch Furniture's WhatsApp number in script.js before using the enquiry form.");
    return;
  }

  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const phone = form.get("phone").trim();
  const interest = form.get("interest");
  const message = form.get("message").trim();

  const text = `Hello Timeless Touch Furniture,\n\nMy name is ${name}.\nPhone: ${phone}\nI'm interested in: ${interest}.\n${message ? `More details: ${message}\n` : ""}\nPlease share your available options and prices. Thank you.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
