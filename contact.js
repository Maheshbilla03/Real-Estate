function toggleMenu() {
  const nav = document.getElementById("navMenu");
  const icon = document.querySelector(".menu-btn i");

  nav.classList.toggle("active");

  if (nav.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
}

/* =========================
   CLOSE MENU ON LINK CLICK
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
   CONTACT FORM VALIDATION
========================= */
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
      successMsg.style.color = "red";
      successMsg.innerText = "⚠ Please fill all fields!";
      return;
    }

    successMsg.style.color = "#7CFF8A";
    successMsg.innerText = "✅ Message sent successfully!";

    form.reset();

    // hide message after 3 seconds
    setTimeout(() => {
      successMsg.innerText = "";
    }, 3000);
  });
}