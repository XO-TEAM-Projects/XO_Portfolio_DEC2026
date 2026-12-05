
const menuToggle = document.getElementById("menuToggle");
const closeMenu = document.getElementById("closeMenu");
const navLinks = document.getElementById("navLinks");
const navOverlay = document.getElementById("navOverlay");

function openMenu() {
    navLinks.classList.add("active");
    navOverlay.classList.add("active");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
}

function closeNavigation() {
    navLinks.classList.remove("active");
    navOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", openMenu);

closeMenu.addEventListener("click", closeNavigation);

navOverlay.addEventListener("click", closeNavigation);

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeNavigation);
});

// Close menu using Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeNavigation();
    }
});
