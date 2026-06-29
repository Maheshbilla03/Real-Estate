function toggleMenu() {
  const nav = document.getElementById("navMenu");
  const icon = document.querySelector(".menu-btn i");

  nav.classList.toggle("active");

  if (nav.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times"); // X icon
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars"); // bars icon
  }
}
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.getElementById("navMenu");
    const icon = document.querySelector(".menu-btn i");

    nav.classList.remove("active");
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  });
});