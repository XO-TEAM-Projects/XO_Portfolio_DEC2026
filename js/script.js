
document.addEventListener("DOMContentLoaded", () => {

    const cards = [...document.querySelectorAll(
        ".services-stack .service-card"
    )];

    if (!cards.length) return;

    let ticking = false;

    const clamp = (value, min, max) => {
        return Math.max(min, Math.min(max, value));
    };

    function updateStack() {

        const startPoint = window.innerHeight * 0.85;
        const stickyPoint = 105;

        cards.forEach((card, index) => {

            let progress = 0;

            const nextCard = cards[index + 1];

            if (nextCard) {

                const nextTop = nextCard.getBoundingClientRect().top;

                progress = clamp(
                    (startPoint - nextTop) /
                    (startPoint - stickyPoint),
                    0,
                    1
                );
            }

            // Scale previous card
            const scale = 1 - progress * 0.07;

            card.style.transform = `scale(${scale})`;

            // Darken previous card
            const brightness = 1 - progress * 0.35;

            card.style.filter = `brightness(${brightness})`;

            // Background color transition
            const startColor = [41, 38, 48];
            const endColor = [27, 28, 35];

            const currentColor = startColor.map((value, i) => {

                return Math.round(
                    value + (endColor[i] - value) * progress
                );

            });

            card.style.backgroundColor =
                `rgb(${currentColor.join(",")})`;

            // Previous card state
            card.classList.toggle(
                "is-behind",
                progress > 0.1
            );

            card.classList.toggle(
                "is-active",
                progress <= 0.1
            );

        });

        ticking = false;
    }

    function requestUpdate() {

        if (!ticking) {

            window.requestAnimationFrame(updateStack);

            ticking = true;
        }
    }

    window.addEventListener("scroll", requestUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestUpdate);

    updateStack();

});
