
const teamTrack = document.querySelector('.team-track');
const teamCards = document.querySelectorAll('.team-card');

function activateCard(selectedCard) {

    // Prevent unnecessary animation
    if (selectedCard.classList.contains('is-active')) return;

    // Change active card
    teamCards.forEach(card => {
        card.classList.remove('is-active');
    });

    selectedCard.classList.add('is-active');

    // Wait for card size transition to start
    requestAnimationFrame(() => {

        const trackRect = teamTrack.getBoundingClientRect();
        const cardRect = selectedCard.getBoundingClientRect();

        const cardCenter =
            selectedCard.offsetLeft +
            selectedCard.offsetWidth / 2;

        const trackCenter = teamTrack.clientWidth / 2;

        const targetScroll = cardCenter - trackCenter;

        teamTrack.scrollTo({
            left: targetScroll,
            behavior: 'smooth'
        });

    });
}

// Click interaction
teamCards.forEach(card => {

    card.addEventListener('click', () => {
        activateCard(card);
    });

});
