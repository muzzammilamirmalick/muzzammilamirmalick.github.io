// Builds the content of Quick view (simple.html) as plain HTML from content.js.
// vite.config.js runs this, so all of the content works without JavaScript in the browser.
//
// The page is a grid of "bubbles", one per category. Each bubble shows a title and a short
// teaser. Hovering (or focusing, or tapping on a phone) zooms it in to show the details.
// Keep the details short: a line or two per item, not paragraphs.
import {
  aboutShort,
  certifications,
  codingSince,
  detailing,
  education,
  experience,
  journey,
  profile,
  projects,
  skills,
} from "../data/content.js";

// Makes text safe to put inside HTML, so "Click & Collect" doesn't break the page.
function escape(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const list = (items, render) => items.map(render).join("\n");

// The first sentence of a description, so each project stays to one line.
const firstSentence = (text) => text.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? text;

const external = (url, label) =>
  `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;

// A project can have a live site (or a tool to try) and its code on GitHub.
function projectLink(project) {
  const links = [];
  if (project.url) links.push(external(project.url, "Live site"));
  else if (project.tool) links.push(external(project.tool, "Try it"));
  if (project.repo) links.push(external(project.repo, "Code"));
  return links.join(" &nbsp;");
}

function renderProject(project) {
  const link = projectLink(project);
  return `<li>
    <p class="item-head"><strong>${escape(project.name)}</strong> <span class="chip">${escape(project.status)}</span></p>
    <p>${escape(firstSentence(project.description))}</p>
    <p class="meta">${escape(project.tech.slice(0, 4).join(" · "))}${link ? ` &nbsp;${link}` : ""}</p>
  </li>`;
}

function renderJob(job) {
  return `<li>
    <p class="item-head"><strong>${escape(job.role)}</strong></p>
    <p class="meta">${escape(job.company)} · ${escape(job.period)}</p>
  </li>`;
}

const chips = (items) => `<p class="chips">${list(items, (item) => `<span class="chip">${escape(item)}</span>`)}</p>`;

// Each bubble: a short title, a teaser that fits on one line, and the details inside.
function categories() {
  const live = projects.filter((project) => project.status === "Live").length;
  const earned = certifications.filter((cert) => cert.status === "Earned");
  const [cars, customers, started] = detailing.stats;

  return [
    {
      id: "projects",
      title: "Projects",
      teaser: `${projects.length} builds · ${live} live`,
      body: `<ul class="items">${list(projects, renderProject)}</ul>`,
    },
    {
      id: "experience",
      title: "Experience",
      teaser: experience
        .slice(0, 3)
        .map((job) => job.company)
        .join(" · "),
      body: `<ul class="items">${list(experience, renderJob)}</ul>`,
    },
    {
      id: "education",
      title: "Education",
      teaser: education
        .map((item) => item.school.split(" ")[0])
        .reverse()
        .join(" → "),
      body: `<ul class="items">${list(
        education,
        (item) => `<li>
          <p class="item-head"><strong>${escape(item.school)}</strong></p>
          <p>${escape(item.program)}</p>
          <p class="meta">${escape(item.period)}</p>
        </li>`
      )}</ul>`,
    },
    {
      id: "skills",
      title: "Skills",
      teaser: `${skills[0].items.slice(0, 3).join(", ")} +more`,
      body: list(
        skills,
        (skill) => `<p class="group">${escape(skill.group)}</p>${chips(skill.items)}`
      ),
    },
    {
      id: "certifications",
      title: "Certs",
      teaser: `${earned.length} earned · Azure, CompTIA`,
      body: `<ul class="items tight">${list(earned, (cert) => `<li>${escape(cert.name)}</li>`)}</ul>`,
    },
    {
      id: "detailing",
      title: "MXM Detailing",
      teaser: "The business I started",
      body: `<div class="stats">
          <p><strong>${escape(`~${cars.value.toLocaleString("en-CA")}`)}</strong>${escape(cars.label)}</p>
          <p><strong>${escape(`${customers.value}${customers.suffix}`)}</strong>${escape(customers.label)}</p>
          <p><strong>${escape(started.value)}</strong>started</p>
        </div>
        ${chips(detailing.services.map((service) => service.name))}
        <p class="meta">${external("https://mxmdetailing.com", "mxmdetailing.com")} &nbsp;${external(detailing.instagram, "Instagram")}</p>`,
    },
    {
      id: "journey",
      title: "Journey",
      teaser: `${journey[0].when} → ${journey[journey.length - 1].when.toLowerCase()}`,
      body: `<ul class="items tight timeline">${list(
        journey,
        (stop) => `<li><span class="when">${escape(stop.when)}</span>${escape(stop.title)}</li>`
      )}</ul>`,
    },
    {
      id: "about",
      title: "About",
      teaser: codingSince,
      body: `<ul class="items tight">${list(aboutShort, (line) => `<li>${escape(line)}</li>`)}</ul>`,
    },
    {
      id: "contact",
      title: "Contact",
      teaser: "Email · LinkedIn · GitHub",
      body: `<ul class="items tight">
          <li><a href="mailto:${escape(profile.email)}">${escape(profile.email)}</a></li>
          <li>${external(profile.linkedin, "LinkedIn")}</li>
          <li>${external(profile.github, "GitHub")}</li>
          ${profile.resume ? `<li><a href="${escape(profile.resume)}" download>Download resume (PDF)</a></li>` : ""}
        </ul>`,
    },
  ];
}

function renderBubble(category, index) {
  const number = String(index + 1).padStart(2, "0");
  return `<section class="bubble" style="--i: ${index}">
    <div class="bubble-card">
      <button class="bubble-face" type="button" aria-expanded="false" aria-controls="detail-${category.id}">
        <span class="bubble-index" aria-hidden="true">${number}</span>
        <span class="bubble-title" data-text="${escape(category.title)}">${escape(category.title)}</span>
        <span class="bubble-teaser">${escape(category.teaser)}</span>
      </button>
      <div class="bubble-detail" id="detail-${category.id}">
        ${category.body}
      </div>
    </div>
  </section>`;
}

export function renderSimplePage() {
  return `<div class="crt" aria-hidden="true"></div>
<header>
  <h1 class="glitch" data-text="${escape(profile.name)}">${escape(profile.name)}</h1>
  <p>${escape(profile.role)}. <span class="highlight">${escape(profile.availability)}.</span></p>
  <ul class="links">
    <li><a href="mailto:${escape(profile.email)}">Email</a></li>
    <li>${external(profile.linkedin, "LinkedIn")}</li>
    <li>${external(profile.github, "GitHub")}</li>
    ${profile.resume ? `<li><a href="${escape(profile.resume)}" download>Resume</a></li>` : ""}
    <li><a href="/">Full experience</a></li>
  </ul>
  <p class="hint"><span class="hint-hover">Hover a bubble to zoom in. Click to keep it open.</span><span class="hint-touch">Tap a bubble to open it.</span></p>
</header>
<main class="bubbles">
${list(categories(), renderBubble)}
</main>`;
}
