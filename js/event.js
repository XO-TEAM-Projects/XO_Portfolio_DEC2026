/* XO Nexus event page: all content comes from data/event.json */

const $ = (id) => document.getElementById(id);

/* create an element with optional class and text */
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

const setText = (id, text) => { $(id).textContent = text || ""; };

function placeholder() {
    const box = el("div", "ev-placeholder");
    box.append(el("i", "fa-regular fa-image"));
    return box;
}

/* image that falls back to a placeholder if the file is missing */
function picture(src, alt) {
    if (!src) return placeholder();
    const img = el("img");
    img.alt = alt || "";
    img.loading = "lazy";
    img.addEventListener("error", () => img.replaceWith(placeholder()));
    img.src = src;
    return img;
}

function box(className, src, alt, tag = "div") {
    const node = el(tag, className);
    node.append(picture(src, alt));
    return node;
}

function list(items = []) {
    const ul = el("ul");
    items.forEach((item) => ul.append(el("li", "", item)));
    return ul;
}

function heading(name, data) {
    const [label, title, text] = document.querySelector(`[data-heading="${name}"]`).children;
    label.textContent = data.label;
    title.textContent = data.title;
    text.textContent = data.text;
}

/* ---------- 01. Hero ---------- */
function renderHero(hero) {
    setText("heroLabel", hero.label);
    setText("heroTitle", hero.title);
    setText("heroHighlight", hero.highlight);
    setText("heroText", hero.text);
    setText("heroButton", hero.button);

    hero.info.forEach((item) => {
        const li = el("li");
        li.append(el("i", item.icon), item.text);
        $("heroInfo").append(li);
    });

    if (hero.image) {
        $("eventHero").style.backgroundImage =
            `linear-gradient(rgba(31,30,37,.7), rgba(31,30,37,.7)), url("${hero.image}")`;
    }
}

/* ---------- 02. Overview ---------- */
function renderOverview(data) {
    heading("overview", data);

    data.cards.forEach((card) => {
        const article = el("article", "vision-card");
        const icon = el("div", "vision-icon");
        icon.append(el("i", card.icon));
        article.append(icon, el("span", "card-label", card.label), el("h3", "", card.title), el("p", "", card.text));
        $("overviewCards").append(article);
    });

    setText("resultsTitle", data.resultsTitle);

    data.stats.forEach((stat) => {
        const item = el("div", "ev-stat");
        item.append(el("strong", "", stat.value), el("span", "", stat.label));
        $("stats").append(item);
    });

    data.outcomes.forEach((text) => $("outcomes").append(el("li", "", text)));
}

/* ---------- Slider (sessions, honoring and panel) ---------- */
function createSlider(name, area) {
    const part = (suffix) => $(name + suffix);
    let items = [];
    let current = 0;
    let timer;

    function paint() {
        const item = items[current];
        part("Image").replaceChildren(picture(item.image, item.title));
        ["Tag", "Title", "Description", "Speaker", "Time"].forEach((key) => {
            if (part(key)) part(key).textContent = item[key.toLowerCase()] || "";
        });
        if (part("TimeWrap")) part("TimeWrap").hidden = !item.time;
        part("Counter").textContent = `${current + 1} / ${items.length}`;
        [...part("Dots").children].forEach((dot, i) => {
            dot.classList.toggle("active", i === current);
            dot.setAttribute("aria-current", i === current);
        });
    }

    function show(index) {
        if (!items.length) return;
        current = (index + items.length) % items.length;
        part("Box").classList.add("changing");
        clearTimeout(timer);
        timer = setTimeout(() => {
            paint();
            part("Box").classList.remove("changing");
        }, 250);
    }

    part("Prev").addEventListener("click", () => show(current - 1));
    part("Next").addEventListener("click", () => show(current + 1));

    area.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") show(current - 1);
        if (e.key === "ArrowRight") show(current + 1);
    });

    /* swipe on phones and tablets */
    let startX = null;
    part("Box").addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    part("Box").addEventListener("touchend", (e) => {
        if (startX === null) return;
        const move = e.changedTouches[0].clientX - startX;
        if (Math.abs(move) > 50) show(current + (move < 0 ? 1 : -1));
        startX = null;
    });

    /* returns a function that fills (or refills) the slider */
    return function load(newItems) {
        if (!newItems.length) return;
        clearTimeout(timer);
        part("Box").classList.remove("changing");
        items = newItems;
        current = 0;
        part("Dots").replaceChildren(...items.map((item, i) => {
            const dot = el("button", "ev-dot");
            dot.setAttribute("aria-label", item.title);
            dot.addEventListener("click", () => show(i));
            return dot;
        }));
        paint();
    };
}

/* ---------- 03. Sessions ---------- */
function renderSessions(data) {
    heading("sessions", data);
    createSlider("session", $("sessions"))(data.items);
}

/* ---------- 04. Honoring ---------- */
function renderHonoring(data) {
    heading("honoring", data);
    const load = createSlider("member", $("honoring"));

    const tabs = data.categories.map((category, index) => {
        const tab = el("button", "ev-tab", category.title);
        tab.addEventListener("click", () => select(index));
        return tab;
    });

    function select(index) {
        tabs.forEach((tab, i) => {
            tab.classList.toggle("active", i === index);
            tab.setAttribute("aria-pressed", i === index);
        });
        load(data.categories[index].items);
    }

    $("honorTabs").append(...tabs);
    select(0);
}

/* ---------- 05. Project launch ---------- */
function renderProject(p) {
    setText("projectLabel", p.label);
    setText("projectTitle", p.title);
    setText("projectText", p.text);
    $("projectImage").append(picture(p.image, p.title));

    p.features.forEach((f) => {
        const row = el("div", "ev-feature");
        const text = el("div");
        text.append(el("h3", "", f.title), el("p", "", f.text));
        row.append(el("i", f.icon), text);
        $("projectFeatures").append(row);
    });

    setText("projectLink", p.link.text);
    $("projectLink").href = p.link.url;
}

/* ---------- Popup ---------- */
function openModal(...content) {
    $("modalBody").replaceChildren(...content);
    $("modal").showModal();
    $("modal").scrollTop = 0;
    document.body.classList.add("modal-open");
}

$("modalClose").addEventListener("click", () => $("modal").close());
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) $("modal").close(); });
$("modal").addEventListener("close", () => document.body.classList.remove("modal-open"));

/* ---------- 06. Panel discussion ---------- */
function renderPanel(data) {
    heading("panel", data);
    setText("panelTopic", data.topic);
    setText("galleryTitle", data.galleryTitle);

    createSlider("talk", $("panel"))(data.speakers);

    data.gallery.forEach((photo) => {
        const button = box("ev-photo", photo.image, photo.caption, "button");
        button.setAttribute("aria-label", photo.caption);
        button.addEventListener("click", () => {
            const text = el("div", "ev-modal-text");
            text.append(el("p", "", photo.caption));
            openModal(box("ev-modal-image", photo.image, photo.caption), text);
        });
        $("gallery").append(button);
    });
}

/* ---------- 07. Booths ---------- */
function renderBooths(data) {
    heading("booths", data);

    data.items.forEach((booth) => {
        const card = el("button", "ev-booth");
        const body = el("span", "ev-booth-body");
        body.append(el("strong", "", booth.company), el("span", "", booth.summary), el("span", "ev-more", "Read the talk →"));
        card.append(box("ev-booth-image", booth.image, booth.company, "span"), body);

        card.addEventListener("click", () => {
            const text = el("div", "ev-modal-text");
            const points = list(booth.highlights);
            points.className = "ev-checks";
            text.append(el("h3", "", booth.company), el("p", "", booth.talk));
            if (booth.highlights?.length) text.append(points);
            openModal(box("ev-modal-image", booth.image, booth.company), text);
        });

        $("boothList").append(card);
    });
}

function renderCta(cta) {
    setText("ctaLabel", cta.label);
    setText("ctaTitle", cta.title);
    setText("ctaText", cta.text);
    setText("ctaLink", cta.button);
    $("ctaLink").href = cta.url;
}

/* ---------- Load data ---------- */
async function loadEvent() {
    try {
        const response = await fetch("data/event.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        renderHero(data.hero);
        renderOverview(data.overview);
        renderSessions(data.sessions);
        renderHonoring(data.honoring);
        renderProject(data.project);
        renderPanel(data.panel);
        renderBooths(data.booths);
        renderCta(data.cta);

        /* jump to the section in the URL once content exists */
        if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } catch (error) {
        console.error(error);
        $("loadError").textContent =
            "Event content could not be loaded. Open the page through a local server (e.g. Live Server) and check data/event.json.";
        $("loadError").hidden = false;
    }
}

loadEvent();
