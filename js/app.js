const DATA_URL = "../data/profiles.json";

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[char]));

function sectionHeading(title, description = "") {
  return `<div class="section-heading">
  <h2>${escapeHTML(title)}</h2>${description ? `<p>${escapeHTML(description)}</p>` : ""}
  </div>`;
}
function imageMarkup(src, alt, className = "") {
  if (!src) return `<div class="${className}"></div>`;
  return `<div class="${className}"><img src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" loading="lazy"></div>`;
}

function setupCompetitionExpand() {
    const root = document.getElementById("profile-root");

    let overlay = document.querySelector(".competition-overlay");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.className = "competition-overlay";
        document.body.appendChild(overlay);
    }

    let activeCard = null;

    function closeCard() {
        if (!activeCard) return;

        activeCard.classList.remove("expanded");
        overlay.classList.remove("active");
        activeCard = null;
    }

    root.addEventListener("click", function(e) {
        const card = e.target.closest(".competition-card");

        if (!card) return;

        if (card === activeCard) return;

        closeCard();

        activeCard = card;
        card.classList.add("expanded");
        overlay.classList.add("active");
    });

    root.addEventListener("dblclick", function(e) {
        const card = e.target.closest(".competition-card");

        if (card && card === activeCard) {
            closeCard();
        }
    });

    overlay.addEventListener("click", closeCard);

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") closeCard();
    });
}

function renderProfile(profile) {
  const root = document.getElementById("profile-root");

  const projects = profile.projects || [];
  const events = profile.events || [];
  const competitions = profile.competitions || [];
  const education = profile.education || [];
  const certificates = profile.certifications || [];

  root.innerHTML = `
    <header class="profile-header">
      <div class="profile-intro">
        <h1 class="profile-name">${escapeHTML(profile.name)}</h1>
        <p class="profile-role">${escapeHTML(profile.role || "")}</p>
        <p class="profile-bio">${escapeHTML(profile.bio || "")}</p>

        <div class="profile-actions">
          ${profile.email ? `
            <a class="contact-link" href="mailto:${escapeHTML(profile.email)}">
              ✉ Contact Me <span class="arrow">↗</span>
            </a>
          ` : ""}

          ${profile.linkedin ? `
            <a class="contact-link" href="${escapeHTML(profile.linkedin)}"
               target="_blank" rel="noopener noreferrer">
              in LinkedIn <span class="arrow">↗</span>
            </a>
          ` : ""}
        </div>
      </div>

      ${imageMarkup(profile.photo, profile.name, "avatar-wrap")}
    </header>

    ${
      education.length ? `
        <section class="section">
          ${sectionHeading("Education")}

          <div class="education-list">
            ${education.map(item => `
              <article class="education-item">
                <strong>${escapeHTML(item.institution)}</strong>
                <span>
                  ${escapeHTML(item.degree || "")}
                  ${item.period ? ` · ${escapeHTML(item.period)}` : ""}
                </span>
                ${item.details ? `<span>${escapeHTML(item.details)}</span>` : ""}
              </article>
            `).join("")}
          </div>
        </section>
      ` : ""
    }

    ${
      projects.length ? `
        <section class="section projects-section">
          ${sectionHeading(
            "Projects",
            "A selection of projects and digital experiences I've worked on."
          )}

          <div class="projects-slider">
            <div class="projects-track">
              ${[...projects, ...projects].map((project, index) => `
                <article class="project-card"
                  ${index >= projects.length ? 'aria-hidden="true"' : ""}>

                  ${imageMarkup(project.image, project.title, "project-image")}

                  <div class="project-info">
                    <h3>${escapeHTML(project.title)}</h3>
                    <p>${escapeHTML(project.description || "")}</p>
                  </div>

                </article>
              `).join("")}
            </div>
          </div>
        </section>
      ` : ""
    }

    ${
      events.length ? `
        <section class="section">
          ${sectionHeading(
            "Events",
            "Experiences, events, and activities I've participated in."
          )}

          <div class="event-layout">
            <div class="event-feature" id="event-image"></div>

            <div class="event-copy">
              <h3 id="event-title"></h3>
              <p id="event-description"></p>
              <div class="event-meta" id="event-meta"></div>

              <div class="event-controls">
                <button class="round-btn" id="event-prev"
                  aria-label="Previous event">‹</button>

                <button class="round-btn" id="event-next"
                  aria-label="Next event">›</button>
              </div>
            </div>
          </div>
        </section>
      ` : ""
    }

    ${
      competitions.length ? `
        <section class="section">
          ${sectionHeading(
            "Competitions",
            "Challenges and competitions that helped me grow and learn."
          )}

          <div class="competition-grid">
            ${competitions.map(item => `
              <article class="competition-card">
                <div class="competition-image">
                  <img
                    src="${escapeHTML(item.image || "img/default-competition.jpg")}"
                    alt="${escapeHTML(item.name)}"
                    loading="lazy">
                </div>

                <div class="competition-content">
                  <h3>${escapeHTML(item.name)}</h3>
                  <p>${escapeHTML(item.description || "")}</p>
                  <span>${escapeHTML(item.result || item.year || "")}</span>
                </div>
              </article>
            `).join("")}
          </div>
        </section>
      ` : ""
    }

    ${
      certificates.length ? `
        <section class="section">
          ${sectionHeading("Certifications")}

          <div class="cert-list">
            ${certificates.map(item => `
              <article class="cert-item">

                <div class="cert-image">
                  ${
                    item.image
                      ? `<img src="${escapeHTML(item.image)}"
                           alt="${escapeHTML(item.name)}"
                           loading="lazy">`
                      : `<div class="cert-placeholder">Certificate</div>`
                  }
                </div>

                <div class="cert-content">
                  <h3>${escapeHTML(item.name)}</h3>

                  <p>
                    ${escapeHTML(item.description ||
                      "A milestone in a journey of continuous learning, dedication, and personal growth.")}
                  </p>

                  <div class="cert-meta">
                    <span>${escapeHTML(item.issuer || "CERTIFICATION")}</span>
                    ${item.year ? `<small>${escapeHTML(item.year)}</small>` : ""}
                  </div>
                </div>

              </article>
            `).join("")}
          </div>
        </section>
      ` : ""
    }
  `;

  if (competitions.length) {
    setupCompetitionExpand();
  }

  if (events.length) {
    let current = 0;

    const showEvent = () => {
      const event = events[current];

      const image = document.getElementById("event-image");

      image.innerHTML = event.image
        ? `<img src="${escapeHTML(event.image)}"
               alt="${escapeHTML(event.name)}">`
        : "";

      document.getElementById("event-title").textContent =
        event.name || "";

      document.getElementById("event-description").textContent =
        event.description || "";

      document.getElementById("event-meta").textContent =
        [event.role, event.date].filter(Boolean).join(" · ");
    };

    document.getElementById("event-prev").addEventListener("click", () => {
      current = (current - 1 + events.length) % events.length;
      showEvent();
    });

    document.getElementById("event-next").addEventListener("click", () => {
      current = (current + 1) % events.length;
      showEvent();
    });

    showEvent();
  }
}

async function init() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error("Could not load profile data.");
    const data = await response.json();
    const params = new URLSearchParams(location.search);
    const requestedId = params.get("id") || data.defaultProfile;
    const profile = data.profiles?.[requestedId];
    if (!profile) throw new Error(`Profile "${requestedId}" was not found.`);
    document.title = `${profile.name} | XO`;
    renderProfile(profile);
  } catch (error) {
    document.getElementById("profile-root").innerHTML = `<div class="empty-state">${escapeHTML(error.message)}<br><br>Run this page through a local server (not by opening the HTML file directly).</div>`;
    console.error(error);
  }
}
init();

