function toggleMenu() {
  const nav = document.getElementById("navMenu");
  const icon = document.querySelector(".menu-btn i");

  nav.classList.toggle("active");

  // Toggle icon (bars ↔ x)
  if (nav.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
}

/* =========================
   AUTO CLOSE MENU ON LINK CLICK
========================= */
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.getElementById("navMenu");
    const icon = document.querySelector(".menu-btn i");

    nav.classList.remove("active");
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  });
});

/* =========================
   OPTIONAL: CARD ANIMATION ON SCROLL
========================= */
const cards = document.querySelectorAll(".property-card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < window.innerHeight - 80) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
      card.style.transition = "0.5s ease";
    }
  });
});