
/* =====================================
   SERVICES CARDS INTERACTION
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach((card) => {

        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-expanded", "false");

        card.addEventListener("click", () => {

            const isAlreadyExpanded = card.classList.contains("is-expanded");

            // Close all cards
            serviceCards.forEach((item) => {
                item.classList.remove("is-expanded");
                item.setAttribute("aria-expanded", "false");
            });

            // Open selected card if it was closed
            if (!isAlreadyExpanded) {
                card.classList.add("is-expanded");
                card.setAttribute("aria-expanded", "true");
            }

        });

        // Keyboard accessibility
        card.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                card.click();
            }

        });

    });

});
