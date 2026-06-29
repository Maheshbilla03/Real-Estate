// Sidebar Active Menu

const menuLinks = document.querySelectorAll(".sidebar a");

menuLinks.forEach(link => {
    link.addEventListener("click", function () {

        menuLinks.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");
    });
});

// Profile Button

document.querySelector(".topbar button")
.addEventListener("click", () => {
    alert("Profile Page Coming Soon!");
});// Sidebar Active Menu

const menuLinks = document.querySelectorAll(".sidebar a");

menuLinks.forEach(link => {
    link.addEventListener("click", function () {

        menuLinks.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");
    });
});

// Profile Button

document.querySelector(".topbar button")
.addEventListener("click", () => {
    alert("Profile Page Coming Soon!");
});