function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text || "";
}

function createLink(item) {
  const a = document.createElement("a");
  a.textContent = item.label;
  a.href = item.url || "#";
  if (item.url && !item.url.startsWith("mailto:") && item.url !== "#") {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  return a;
}

function renderLinks() {
  const box = document.getElementById("links");
  if (!box) return;
  box.innerHTML = "";
  (SITE_DATA.links || []).forEach((item) => box.appendChild(createLink(item)));
}

function renderResearchInterests() {
  const box = document.getElementById("research-interests");
  if (!box) return;
  box.innerHTML = "";
  (SITE_DATA.researchInterests || []).forEach((item) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = item;
    box.appendChild(span);
  });
}

function renderPublications() {
  const list = document.getElementById("publication-list");
  if (!list) return;
  list.innerHTML = "";
  (SITE_DATA.publications || []).forEach((pub) => {
    const li = document.createElement("li");
    li.className = "publication-item";

    const title = document.createElement(pub.url && pub.url !== "#" ? "a" : "div");
    title.className = "publication-title";
    title.textContent = pub.title;
    if (pub.url && pub.url !== "#") {
      title.href = pub.url;
      title.target = "_blank";
      title.rel = "noopener noreferrer";
    }

    const authors = document.createElement("p");
    authors.className = "publication-authors";
    authors.textContent = pub.authors || "";

    const venue = document.createElement("p");
    venue.className = "publication-venue";
    venue.textContent = pub.venue || "";

    li.append(title, authors, venue);
    if (pub.note) {
      const note = document.createElement("p");
      note.className = "publication-note";
      note.textContent = pub.note;
      li.appendChild(note);
    }
    list.appendChild(li);
  });
}

function renderProjects() {
  const list = document.getElementById("project-list");
  if (!list) return;
  list.innerHTML = "";
  (SITE_DATA.projects || []).forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const role = document.createElement("p");
    role.className = "project-role";
    role.textContent = project.role || "";

    const title = document.createElement("h3");
    title.textContent = project.title || "";

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description || "";

    card.append(role, title, desc);
    list.appendChild(card);
  });
}

function renderTimeline() {
  const list = document.getElementById("education-list");
  if (!list) return;
  list.innerHTML = "";
  (SITE_DATA.education || []).forEach((item) => {
    const card = document.createElement("article");
    card.className = "timeline-card";

    const period = document.createElement("p");
    period.className = "timeline-period";
    period.textContent = item.period || "";

    const title = document.createElement("h3");
    title.textContent = item.title || "";

    const desc = document.createElement("p");
    desc.className = "timeline-desc";
    desc.textContent = item.description || "";

    card.append(period, title, desc);
    list.appendChild(card);
  });
}

function renderHonors() {
  const list = document.getElementById("honor-list");
  if (!list) return;
  list.innerHTML = "";
  (SITE_DATA.honors || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function init() {
  document.documentElement.lang = "zh-CN";
  setText("page-title", SITE_DATA.pageTitle);
  document.title = SITE_DATA.pageTitle || "Academic Homepage";
  setText("name", SITE_DATA.name);
  setText("title", SITE_DATA.title);
  setText("affiliation", SITE_DATA.affiliation);
  setText("bio", SITE_DATA.bio);
  setText("publication-summary", SITE_DATA.publicationSummary);
  setText("footer-text", `© ${new Date().getFullYear()} ${SITE_DATA.name || "Academic Homepage"}`);

  const photo = document.getElementById("profile-photo");
  if (photo && SITE_DATA.photo) photo.src = SITE_DATA.photo;

  renderLinks();
  renderResearchInterests();
  renderPublications();
  renderProjects();
  renderTimeline();
  renderHonors();
}

init();
