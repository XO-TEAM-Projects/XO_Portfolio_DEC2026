
document.addEventListener("DOMContentLoaded", () => {

    const box = document.getElementById("achievement-box");

    const image = document.getElementById("achievement-image");
    const title = document.getElementById("achievement-title");
    const description = document.getElementById("achievement-description");
    const date = document.getElementById("achievement-date");
    const counter = document.getElementById("achievement-counter");

    const prevButton = document.getElementById("achievement-prev");
    const nextButton = document.getElementById("achievement-next");

    let achievements = [];
    let currentIndex = 0;
    let isChanging = false;

    async function loadAchievements() {

        try {

            const response = await fetch("data/achievements.json");

            if (!response.ok) {
                throw new Error("Failed to load achievements.");
            }

            const data = await response.json();

            achievements = (data.achievements || [])
                .sort((a, b) => new Date(b.date) - new Date(a.date));

            if (achievements.length === 0) {
                document.querySelector(".achievements-section").style.display = "none";
                return;
            }

            showAchievement();

        } catch (error) {

            console.error("Achievements Error:", error);

            box.innerHTML = "<p>Unable to load achievements.</p>";

        }
    }

    function showAchievement() {

        if (isChanging) return;

        isChanging = true;

        const item = achievements[currentIndex];

        box.classList.add("changing");

        setTimeout(() => {

            image.src = item.image;
            image.alt = item.title;

            title.textContent = item.title;
            description.textContent = item.description;

            date.textContent = new Date(item.date + "T00:00:00")
                .toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                });

            counter.textContent =
                `${String(currentIndex + 1).padStart(2, "0")} / ${String(achievements.length).padStart(2, "0")}`;

            box.classList.remove("changing");

            isChanging = false;

        }, 250);
    }

    nextButton.addEventListener("click", () => {

        currentIndex = (currentIndex + 1) % achievements.length;

        showAchievement();

    });

    prevButton.addEventListener("click", () => {

        currentIndex =
            (currentIndex - 1 + achievements.length) % achievements.length;

        showAchievement();

    });

    loadAchievements();

});
