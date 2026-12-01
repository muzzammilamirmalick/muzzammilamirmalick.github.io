// Builds the content of Simple view (simple.html) as plain HTML from content.js.
// vite.config.js runs this, so all of the content works without JavaScript in the browser.
import {
  about,
  buildcoachApp,
  certifications,
  detailing,
  education,
  experience,
  flightApp,
  journey,
  mxmApp,
  operationsTool,
  profile,
  projects,
  simpleBoot,
  skills,
  trainingTool,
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

// Ends a line with a full stop, unless it already has one.
const sentence = (text) => (/[.!?]$/.test(text) ? text : `${text}.`);

// A journey link goes either to the code on GitHub or to a live site.
const linkLabel = (url) => (url.includes("github.com") ? "View code" : "Visit live site");

function renderJourneyStop(stop) {
  const detail = stop.detail ? ` ${escape(sentence(stop.detail))}` : "";
  const status = stop.status ? ` <span class="status">${escape(stop.status)}</span>` : "";
  const link = stop.link
    ? ` <a href="${escape(stop.link)}" target="_blank" rel="noopener noreferrer">${linkLabel(stop.link)}</a>`
    : "";
  return `<li><strong>${escape(stop.when)}:</strong> ${escape(sentence(stop.title))}${detail}${status}${link}</li>`;
}

function renderProject(project) {
  const { highlights } = project;
  return `<li class="project">
    <h3>${escape(project.name)} <span class="status">${escape(project.status)}</span></h3>
    <p>${escape(project.description)}</p>
    ${highlights ? `<ul class="points">${list(highlights, (item) => `<li>${escape(item)}</li>`)}</ul>` : ""}
    <p class="meta">${escape(project.tech.join(", "))}</p>
    ${project.url ? `<p><a href="${escape(project.url)}" target="_blank" rel="noopener noreferrer">Visit live site</a></p>` : ""}
    ${project.tool ? `<p><a href="${escape(project.tool)}" target="_blank" rel="noopener noreferrer">Open the tool</a></p>` : ""}
    ${project.repo ? `<p><a href="${escape(project.repo)}" target="_blank" rel="noopener noreferrer">View on GitHub</a></p>` : ""}
    ${project.codeNote ? `<p class="meta">${escape(project.codeNote)}</p>` : ""}
  </li>`;
}

function renderJob(job) {
  const place = job.location ? `, ${escape(job.location)}` : "";
  return `<li>
    <h3>${escape(job.role)}, ${escape(job.company)}</h3>
    <p class="meta">${escape(job.period)}${place}</p>
    ${job.points ? `<ul class="points">${list(job.points, (point) => `<li>${escape(point)}</li>`)}</ul>` : ""}
  </li>`;
}

function renderSkill(skill) {
  const learning = skill.learning.length
    ? `<p class="meta">Learning: ${escape(skill.learning.join(", "))}</p>`
    : "";
  return `<li>
    <h3>${escape(skill.group)}</h3>
    <p>${escape(skill.items.join(", "))}</p>
    ${learning}
  </li>`;
}

function renderCertification(cert) {
  const date = cert.date ? ` ${escape(cert.date)}` : "";
  const verify = cert.url ? ` <a href="${escape(cert.url)}">Verify</a>` : "";
  return `<li>${escape(cert.name)} <span class="status">${escape(cert.status)}${date}</span>${verify}</li>`;
}

// One typed line. CSS does the typing, using the line's number and its count of letters.
function renderBootLine(line, index) {
  const { length } = line;
  return `<span class="boot-line" style="--line: ${index}; --chars: ${length}; --typing: steps(${length})">${escape(line)}</span>`;
}

export function renderSimplePage() {
  return `<div class="crt" aria-hidden="true"></div>
<div class="boot" aria-hidden="true">${list(simpleBoot, renderBootLine)}</div>
<header>
  <h1>${escape(profile.name)}</h1>
  <p>${escape(profile.role)}</p>
  <p class="highlight">${escape(profile.availability)}</p>
  <ul class="links">
    <li><a href="mailto:${escape(profile.email)}">${escape(profile.email)}</a></li>
    <li><a href="${escape(profile.linkedin)}">LinkedIn</a></li>
    <li><a href="${escape(profile.github)}">GitHub</a></li>
    ${profile.resume ? `<li><a href="${escape(profile.resume)}" download>Download resume</a></li>` : ""}
  </ul>
  <p><a href="/">Open the full MuzzOS experience</a></p>
</header>
<main>
  <section class="snapshot">
    <h2>In 30 seconds</h2>
    <ul class="points">
      <li>Software Development student at Mohawk College, looking for a May 2027 co-op.</li>
      <li>Built and launched <a href="${escape(mxmApp.url)}" target="_blank" rel="noopener noreferrer">mxmdetailing.com</a>, a full booking platform for my own detailing business, with React, C#, ASP.NET Core and Azure.</li>
      <li>Built My Sky, a live flight tracker fed by my own ADS-B antenna on a Raspberry Pi. <a href="${escape(flightApp.repo)}" target="_blank" rel="noopener noreferrer">Code on GitHub</a>.</li>
      <li>Built gesture control for my computer: both hands tracked at 60 fps, gestures I train myself and offline voice commands. <a href="https://github.com/muzzammilamirmalick/gesture-desktop" target="_blank" rel="noopener noreferrer">Code on GitHub</a>.</li>
      <li>Launched <a href="${escape(buildcoachApp.url)}" target="_blank" rel="noopener noreferrer">BuildCoach</a>, an AI coding coach in React and ASP.NET Core on Azure that reviews, explains and helps debug code without writing it for you. <a href="${escape(buildcoachApp.repo)}" target="_blank" rel="noopener noreferrer">Code on GitHub</a>.</li>
      <li>Built two tools you can try now: <a href="${escape(operationsTool.url)}" target="_blank" rel="noopener noreferrer">${escape(operationsTool.name)}</a> and <a href="${escape(trainingTool.url)}" target="_blank" rel="noopener noreferrer">${escape(trainingTool.name)}</a>.</li>
      <li>Promoted through five roles at IKEA to acting warehouse supervisor, and ran my own detailing business to about 1,000 cars.</li>
      <li>Microsoft Certified: Azure Developer Associate (AZ-204), Azure AI Fundamentals (AI-900) and Azure Fundamentals (AZ-900), plus CompTIA A+.</li>
    </ul>
  </section>
  <section>
    <h2>Projects</h2>
    <ul class="stack">${list(projects, renderProject)}</ul>
  </section>
  <section>
    <h2>Experience</h2>
    <ul class="stack">${list(experience, renderJob)}</ul>
    <h2>Education</h2>
    <ul class="stack">
      ${list(education, (item) => `<li><h3>${escape(item.school)}</h3><p>${escape(item.program)}</p><p class="meta">${escape(item.period)}</p></li>`)}
    </ul>
  </section>
  <section>
    <h2>Skills</h2>
    <ul class="stack">${list(skills, renderSkill)}</ul>
  </section>
  <section>
    <h2>Certifications</h2>
    <ul class="stack">${list(certifications, renderCertification)}</ul>
  </section>
  <section>
    <h2>About</h2>
    ${list(about, (paragraph) => `<p>${escape(paragraph)}</p>`)}
  </section>
  <section>
    <h2>Journey</h2>
    <ul class="stack">
      ${list(journey, renderJourneyStop)}
    </ul>
  </section>
  <section>
    <h2>${escape(detailing.name)}</h2>
    <p>${escape(detailing.tagline)}</p>
    <ol class="points">${list(detailing.story, (step) => `<li>${escape(step.text)}</li>`)}</ol>
    <p>About 1,000 cars detailed and 100+ customers, including businesses and dealerships on monthly retainers. Started in 2022 in the GTA.</p>
    <p>Services: ${escape(detailing.services.map((service) => service.name).join(", "))}.</p>
    <p><span class="status">${escape(mxmApp.status)}</span> Booking app: <a href="${escape(mxmApp.url)}" target="_blank" rel="noopener noreferrer">${escape(mxmApp.url.replace("https://", ""))}</a>. ${escape(mxmApp.credit)}.</p>
    <p><a href="${escape(detailing.instagram)}">${escape(detailing.name)} on Instagram</a></p>
  </section>
  <section>
    <h2>Contact</h2>
    <p><a href="mailto:${escape(profile.email)}">${escape(profile.email)}</a></p>
    <p><a href="/">Open the full MuzzOS experience</a></p>
  </section>
</main>`;
}
