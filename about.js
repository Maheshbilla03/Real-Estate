window.addEventListener("scroll", function () {
  const elements = document.querySelectorAll(".reveal");

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const height = window.innerHeight;

    if (top < height - 100) {
      el.classList.add("active");
    }
  });
});
function toggleMenu() {
  const nav = document.getElementById("navMenu");
  const icon = document.querySelector(".menu-btn i");

  nav.classList.toggle("active");

  // Toggle icon (bars ↔ x)
  if (nav.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times"); // X icon
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars"); // bars icon
  }
}