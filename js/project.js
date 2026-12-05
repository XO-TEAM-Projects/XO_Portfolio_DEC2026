
document.addEventListener("DOMContentLoaded", () => {

    const slider = document.getElementById("projectsSlider");
    const track = document.getElementById("projectsTrack");

    const prevBtn = document.getElementById("projectsPrev");
    const nextBtn = document.getElementById("projectsNext");

    const modal = document.getElementById("projectModal");
    const modalClose = document.getElementById("projectModalClose");
    const modalContent = document.getElementById("projectModalContent");

    const counter = document.getElementById("projectsCounter");
    const progress = document.getElementById("projectsProgress");

    let projects = [];


    // Escape HTML content
    function escapeHTML(value = "") {

        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);

    }


    // Load projects from JSON
    async function loadProjects() {

        try {

            const response = await fetch("data/projects.json");

            if (!response.ok) {
                throw new Error("Unable to load projects.json");
            }

            const data = await response.json();

            projects = Array.isArray(data.projects)
                ? data.projects
                : [];

            renderProjects();

        } catch (error) {

            console.error("Projects error:", error);

            track.innerHTML = `
                <p class="projects-empty">
                    Unable to load projects.
                </p>
            `;

        }

    }


    // Create project cards
    function renderProjects() {

        track.innerHTML = "";

        if (!projects.length) {

            track.innerHTML = `
                <p class="projects-empty">
                    No projects available yet.
                </p>
            `;

            updateSlider();
            return;

        }

        projects.forEach(project => {

            const card = document.createElement("article");

            card.className = "project-card";
            card.tabIndex = 0;
            card.setAttribute("role", "button");

            card.setAttribute(
                "aria-label",
                `View ${project.name} details`
            );

            card.innerHTML = `

                <div class="project-card-image">

                    <img
                        src="${escapeHTML(project.image)}"
                        alt="${escapeHTML(project.name)}"
                        loading="lazy"
                    >

                </div>


                <div class="project-card-content">

                    <h3>
                        ${escapeHTML(project.name)}
                    </h3>

                    <p>
                        ${escapeHTML(project.shortDescription || "")}
                    </p>

                    <div class="project-card-bottom">

                        <span>View Project Details</span>

                        <span>&rarr;</span>

                    </div>

                </div>

            `;

            card.addEventListener("click", () => {
                openProject(project);
            });

            card.addEventListener("keydown", event => {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();
                    openProject(project);

                }

            });

            track.appendChild(card);

        });

        slider.scrollLeft = 0;

        updateSlider();

    }


    // Open project details
    function openProject(project) {

        const features = Array.isArray(project.features)
            ? project.features
            : [];

        const technologies = Array.isArray(project.technologies)
            ? project.technologies
            : [];

        const gallery = Array.isArray(project.gallery)
            ? project.gallery
            : [];


        modalContent.innerHTML = `

            <div class="project-details">

                <!-- Large Project Image -->

                <div class="project-details-image">

                    <img
                        src="${escapeHTML(project.image)}"
                        alt="${escapeHTML(project.name)}"
                    >

                </div>


                <!-- Project Information -->

                <div class="project-details-content">

                    <h2>
                        ${escapeHTML(project.name)}
                    </h2>

                    <p class="project-details-description">
                        ${escapeHTML(project.description || "")}
                    </p>


                    ${
                        project.overview
                        ? `
                            <h3>Project Overview</h3>

                            <p class="project-details-overview">
                                ${escapeHTML(project.overview)}
                            </p>
                        `
                        : ""
                    }


                    ${
                        features.length
                        ? `
                            <h3>Key Features</h3>

                            <ul class="project-details-features">

                                ${features.map(feature => `
                                    <li>${escapeHTML(feature)}</li>
                                `).join("")}

                            </ul>
                        `
                        : ""
                    }


                    ${
                        technologies.length
                        ? `
                            <h3>Technologies Used</h3>

                            <div class="project-details-technologies">

                                ${technologies.map(tech => `
                                    <span class="project-details-tech">
                                        ${escapeHTML(tech)}
                                    </span>
                                `).join("")}

                            </div>
                        `
                        : ""
                    }


                    ${
                        gallery.length
                        ? `
                            <h3>Project Gallery</h3>

                            <div class="project-details-gallery">

                                ${gallery.map((image, index) => `
                                    <img
                                        src="${escapeHTML(image)}"
                                        alt="${escapeHTML(project.name)} - Image ${index + 1}"
                                        loading="lazy"
                                    >
                                `).join("")}

                            </div>
                        `
                        : ""
                    }


                    ${
                        project.projectUrl
                        ? `
                            <a
                                href="${escapeHTML(project.projectUrl)}"
                                class="project-details-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit Project <span>&rarr;</span>
                            </a>
                        `
                        : ""
                    }

                </div>

            </div>

        `;

        modal.showModal();

        document.body.classList.add("project-modal-open");

    }


    // Close project modal
    function closeModal() {

        if (modal.open) {
            modal.close();
        }

    }

    modalClose.addEventListener("click", closeModal);

    modal.addEventListener("close", () => {

        document.body.classList.remove("project-modal-open");

    });


    // Close when clicking outside
    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }

    });


    // Slider movement
    function getScrollAmount() {

        const card = track.querySelector(".project-card");

        if (!card) return 0;

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0;

        return card.offsetWidth + gap;

    }


    prevBtn.addEventListener("click", () => {

        slider.scrollBy({
            left: -getScrollAmount(),
            behavior: "smooth"
        });

    });


    nextBtn.addEventListener("click", () => {

        slider.scrollBy({
            left: getScrollAmount(),
            behavior: "smooth"
        });

    });


    // Update slider counter and progress
    function updateSlider() {

        const maxScroll = Math.max(
            0,
            slider.scrollWidth - slider.clientWidth
        );

        const currentScroll = Math.max(0, slider.scrollLeft);

        const percentage = maxScroll > 0
            ? (currentScroll / maxScroll) * 100
            : 100;

        progress.style.width = `${percentage}%`;

        const cardWidth = getScrollAmount();

        const currentIndex = projects.length
            ? Math.min(
                projects.length,
                Math.floor(currentScroll / Math.max(1, cardWidth)) + 1
            )
            : 0;

        counter.textContent =
            `${String(currentIndex).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

        prevBtn.disabled = currentScroll <= 2;

        nextBtn.disabled = currentScroll >= maxScroll - 2;

    }


    slider.addEventListener("scroll", updateSlider);

    window.addEventListener("resize", updateSlider);


    // Initialize
    loadProjects();

});
