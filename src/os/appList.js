// Every app in MuzzOS. To add an app, build its component and add one block here.
// "width" and "height" are its starting window size on desktop.
// lazy() means an app's code only downloads when it is needed, which keeps the site fast.
import { lazy } from "react";
import TerminalApp from "../apps/TerminalApp.jsx";
import WelcomeApp from "../apps/WelcomeApp.jsx";
import { operationsTool, profile, trainingTool } from "../data/content.js";

const loaders = {
  journey: () => import("../apps/JourneyApp.jsx"),
  projects: () => import("../apps/ProjectsApp.jsx"),
  detailing: () => import("../apps/DetailingApp.jsx"),
  mxm: () => import("../apps/MxmProjectApp.jsx"),
  flight: () => import("../apps/FlightProjectApp.jsx"),
  operations: () => import("../apps/OperationsDashboardApp.jsx"),
  training: () => import("../apps/TrainingSimulatorApp.jsx"),
  intro: () => import("../apps/IntroVideoApp.jsx"),
  experience: () => import("../apps/ExperienceApp.jsx"),
  skills: () => import("../apps/SkillsApp.jsx"),
  certifications: () => import("../apps/CertificationsApp.jsx"),
  contact: () => import("../apps/ContactApp.jsx"),
  resume: () => import("../apps/ResumeApp.jsx"),
  trash: () => import("../apps/TrashApp.jsx"),
};

export const apps = [
  { id: "terminal", label: "Terminal", icon: "terminal", width: 600, height: 460, Component: TerminalApp },
  { id: "journey", label: "Journey", icon: "journey", width: 620, height: 610, Component: lazy(loaders.journey) },
  { id: "projects", label: "Projects", icon: "projects", width: 780, height: 610, Component: lazy(loaders.projects) },
  { id: "detailing", label: "MXM Detailing", icon: "car", width: 700, height: 610, Component: lazy(loaders.detailing) },
  // The MXM booking app project. It opens from Projects, MXM Detailing and the terminal, so it has no desktop icon.
  { id: "mxm", label: "MXM booking app", icon: "car", width: 760, height: 620, Component: lazy(loaders.mxm), hidden: true },
  // The My Sky flight tracker project. Opens from Projects, so it has no desktop icon.
  { id: "flight", label: "My Sky flight tracker", icon: "projects", width: 800, height: 640, Component: lazy(loaders.flight), hidden: true },
  // The two standalone tools. "iconLabel" is a shorter name that fits under the icon.
  { id: "operations", label: operationsTool.name, iconLabel: "Team Ops Dashboard", icon: "dashboard", width: 1000, height: 660, Component: lazy(loaders.operations) },
  { id: "training", label: trainingTool.name, iconLabel: "Training Simulator", icon: "school", width: 900, height: 660, Component: lazy(loaders.training) },
  { id: "experience", label: "Experience", icon: "experience", width: 560, height: 480, Component: lazy(loaders.experience) },
  { id: "skills", label: "Skills", icon: "skills", width: 520, height: 400, Component: lazy(loaders.skills) },
  { id: "certifications", label: "Certifications", icon: "certifications", width: 540, height: 360, Component: lazy(loaders.certifications) },
  { id: "contact", label: "Contact", icon: "contact", width: 400, height: 330, Component: lazy(loaders.contact) },
  // Hidden until profile.resume is set in content.js.
  { id: "resume", label: "Resume.pdf", icon: "resume", width: 320, height: 290, Component: lazy(loaders.resume), hidden: !profile.resume },
  { id: "trash", label: "Trash", icon: "trash", width: 400, height: 260, Component: lazy(loaders.trash) },
  // My intro video. It opens from the round bubble in the corner, so it has no desktop icon.
  // 880 by 532 fits a 16:9 video under the title bar.
  { id: "intro", label: "intro.mp4", icon: "play", width: 880, height: 532, Component: lazy(loaders.intro), hidden: true },
  // Welcome opens by itself on arrival, so it has no desktop icon.
  { id: "welcome", label: "Welcome", icon: "spark", width: 360, height: 330, Component: WelcomeApp, hidden: true },
];

export const appById = Object.fromEntries(apps.map((app) => [app.id, app]));

// The icons shown on the desktop.
export const desktopApps = apps.filter((app) => !app.hidden);

// The apps that always sit in the dock.
export const dockAppIds = ["terminal", "projects", "operations", "training", "journey", "contact"];

// The phone home screen groups the apps so a visitor can see where to start.
// Each app gets one short hint under its name. Hidden apps (like Resume with no PDF) are skipped.
export const phoneSections = [
  {
    title: "My work",
    apps: [
      { id: "projects", hint: "Everything I've built" },
      { id: "detailing", hint: "The business I started" },
      { id: "operations", hint: "Shift dashboard, in use at IKEA" },
      { id: "training", hint: "Onboarded 15+ coworkers" },
    ],
  },
  {
    title: "About me",
    apps: [
      { id: "experience", hint: "Jobs and roles" },
      { id: "journey", hint: "From age 8 to now" },
      { id: "skills", hint: "Languages and tools" },
      { id: "certifications", hint: "Azure and CompTIA" },
      { id: "resume", hint: "Download the PDF" },
      { id: "contact", hint: "Email, LinkedIn, GitHub" },
    ],
  },
  {
    title: "Extras",
    apps: [
      { id: "terminal", hint: "Type commands, find easter eggs" },
      { id: "trash", hint: "Take a look" },
    ],
  },
].map((section) => ({
  ...section,
  apps: section.apps.filter((entry) => appById[entry.id] && !appById[entry.id].hidden),
}));

// Quietly downloads the other apps once the browser is idle, so they open instantly later.
export function preloadApps() {
  const loadAll = () => Object.values(loaders).forEach((load) => load());
  if (window.requestIdleCallback) window.requestIdleCallback(loadAll);
  else setTimeout(loadAll, 1500); // Safari doesn't have requestIdleCallback yet.
}
