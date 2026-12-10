// All of the website's content lives in this one file.
// To change the site's text, add a project or update a certification, edit it here.

// Your IKEA job title. It is used in About, Journey and Experience.
const ikeaTitle = "Logistics Associate, Level 3 (Acting Warehouse Supervisor)";

export const profile = {
  name: "Muzzammil Malick",
  role: "Software Development student at Mohawk College",
  availability: "Looking for a May 2027 co-op",
  email: "muzzammilmalick@gmail.com",
  linkedin: "https://www.linkedin.com/in/muzzammil-malick-2a8346346/",
  github: "https://github.com/muzzammilamirmalick",
  // Set to null to hide the Resume window, terminal command and Simple view link.
  resume: "/resume.pdf",
};

// The messages typed on the monitor during the intro.
export const boot = {
  command: "boot portfolio --user muzzammil",
  steps: ["Loading skills", "Mounting projects", "Starting detailing app"],
};

// The full About text. Each string is one paragraph. (Not shown anywhere right now;
// Quick view uses aboutShort.)
export const about = [
  "I've been writing code since I was 8 and taking computers apart for almost as long. During COVID I turned that into a business, repairing phones and computers across the GTA and setting up home offices.",
  `Today I'm a ${ikeaTitle} at IKEA, where I find what slows the team down and fix it. I study Software Development at Mohawk College, and I'm happiest where code meets hardware: embedded systems, aviation and logistics.`,
  "I build things that work in the real world, and I'm looking for a May 2027 co-op where I can do that on a real team.",
];

// The two lines the "about" terminal command prints. Quick view shows them too.
export const aboutShort = [
  "I'm happiest where code meets hardware: embedded systems, aviation and logistics.",
  "I build things that work in the real world.",
];

// The stops on the Journey timeline. "detail" appears when someone clicks a stop.
// "icon" is a name from src/components/ui/Icon.jsx.
export const journey = [
  {
    when: "Age 8",
    title: "Wrote my first code",
    icon: "terminal",
  },
  {
    when: "2020",
    title: "Started a repair business",
    detail:
      "A phone and computer repair business in the GTA during COVID. I built home office setups so people could keep working.",
    icon: "wrench",
  },
  {
    when: "2022",
    title: "Started MXM Detailing",
    detail: "With a wagon, going door to door in my neighbourhood.",
    icon: "car",
  },
  {
    when: "2024",
    title: `${ikeaTitle} at IKEA`,
    detail: "Building systems and processes that make daily work faster.",
    icon: "experience",
  },
  {
    when: "Dec 2024",
    title: "Hour of Code volunteer at Dr. Davey Elementary School",
    detail: "Taught kids to build their own games with block-based coding, until May 2025.",
    icon: "school",
  },
  {
    when: "2025",
    title: "Started Software Development at Mohawk College",
    icon: "school",
  },
  {
    when: "March 2026",
    title: "Project Lead, Riipen Labs consulting project for EduTutor",
    detail:
      "Built a growth strategy for EduTutor, a Toronto tutoring company, and kept the team on track after two members left.",
    icon: "projects",
  },
  {
    when: "April 2026",
    title: "Operations Lead, Riipen Labs project for the Art Circle of Alberta",
    detail: "Built a revenue strategy and a new website in Next.js.",
    icon: "projects",
  },
  {
    when: "Oct 2026",
    title: "Built the My Sky flight tracker",
    detail:
      "A live map of planes over Hamilton from my own ADS-B antenna on a Raspberry Pi.",
    status: "Built",
    link: "https://github.com/muzzammilamirmalick/flight-tracker",
    icon: "projects",
  },
  {
    when: "Nov 2026",
    title: "Launched the MXM Detailing booking app",
    detail: "Built for my own detailing business",
    status: "Live",
    link: "https://mxmdetailing.com",
    icon: "car",
  },
  {
    when: "Nov 2026",
    title: "Earned Azure AI Fundamentals and Azure Developer Associate",
    icon: "certifications",
  },
  {
    when: "Now",
    title: "Looking for a May 2027 co-op",
    icon: "spark",
  },
];

// The numbers that count up on the Journey app.
export const stats = [
  { value: 1000, prefix: "About ", label: "cars detailed" },
  { value: 100, suffix: "+", label: "customers" },
  { value: 2, label: "businesses started" },
  { value: 2, suffix: "+", label: "years at IKEA" },
];

export const codingSince = "Coding since age 8";

// The MXM Detailing booking app. Projects, the MXM Detailing app, Journey and Simple view
// all read from here, so a change made once shows up everywhere.
export const mxmApp = {
  name: "MXM Detailing booking app and website",
  status: "Live",
  url: "https://mxmdetailing.com",
  credit: "Built for my own detailing business",
  description:
    "Online booking with photo quotes, an owner dashboard and retainer accounts for dealerships.",
  tech: ["React", "C#", "ASP.NET Core", "SQL Server", "Azure"],
  highlights: [
    "Approval-based booking with photo quotes",
    "Owner dashboard with two-factor login and retainer tracking",
    "380+ automated tests",
    "GitHub Actions deploy pipeline",
  ],
  // The code is in a private repository.
  codeNote: "Code walkthrough available on request",
  // Screenshots of the live site, saved as WebP in public/projects/mxm/.
  screenshots: [
    {
      src: "/projects/mxm/home-desktop.webp",
      width: 1200,
      height: 750,
      alt: "The MXM Detailing home page on a desktop, with a Book now button and a car you can wipe clean",
      caption: "Home page, desktop",
    },
    {
      src: "/projects/mxm/booking-builder.webp",
      width: 1200,
      height: 750,
      alt: "The booking builder, with Full Detail chosen and an estimated total of $150",
      caption: "Booking builder with a live estimate",
    },
    {
      src: "/projects/mxm/home-phone.webp",
      width: 390,
      height: 844,
      alt: "The MXM Detailing home page on a phone",
      caption: "Home page, phone",
      phone: true,
    },
  ],
};

// The My Sky flight tracker. Projects, the My Sky window, Journey and Simple view
// all read from here, so a change made once shows up everywhere.
export const flightApp = {
  name: "My Sky flight tracker",
  status: "Built",
  repo: "https://github.com/muzzammilamirmalick/flight-tracker",
  description:
    "A live map of planes over Hamilton from my own ADS-B antenna on a Raspberry Pi. It shows which way to look and what each plane is.",
  tech: ["C#", "ASP.NET Core", "PostgreSQL", "React", "TypeScript", "Raspberry Pi"],
  highlights: [
    "Reads planes from my own antenna, with OpenSky as a backup source behind one interface",
    "Look Up card: the compass direction and angle to find the plane in the real sky",
    "Live map with altitude colours, smooth motion and fading trails",
    "Split-flap board, a day replay and a Today over Hamilton stats page",
    "Aviation history: 10 famous flights mapped from official accident reports, with the ATC exchange and the safety lessons",
    "xUnit and Vitest tests, with a GitHub Actions pipeline",
  ],
  // When the demo video is ready, put it in public/videos/ and set:
  // video: "/videos/my-sky.mp4",
  screenshots: [
    {
      src: "/projects/flight-tracker/flight-replay.webp",
      width: 1440,
      height: 900,
      alt: "The My Sky live map replaying the evening planes over Hamilton",
      caption: "Replaying the day over Hamilton",
    },
    {
      src: "/projects/flight-tracker/flight-details.webp",
      width: 1440,
      height: 900,
      alt: "Tapping a plane shows its airline, type, altitude, speed and route",
      caption: "Plane details in plain words",
    },
    {
      src: "/projects/flight-tracker/flight-today.webp",
      width: 1440,
      height: 900,
      alt: "The Today over Hamilton page, showing the planes picked up and the busiest hour",
      caption: "Today over Hamilton",
    },
    {
      src: "/projects/flight-tracker/flight-history.webp",
      width: 1440,
      height: 900,
      alt: "The Aviation history page showing Air Transat 236's path across the Atlantic with numbered key points and a timeline",
      caption: "Aviation history, from the accident reports",
    },
    {
      src: "/projects/flight-tracker/flight-phone-live.webp",
      width: 390,
      height: 844,
      alt: "The live map on a phone",
      caption: "Live map, phone",
      phone: true,
    },
    {
      src: "/projects/flight-tracker/flight-phone-board.webp",
      width: 390,
      height: 844,
      alt: "The nearest planes board on a phone",
      caption: "Nearest planes, phone",
      phone: true,
    },
    {
      src: "/projects/flight-tracker/flight-phone-history.webp",
      width: 390,
      height: 844,
      alt: "The Aviation history page on a phone, with the map on top and the list of flights below",
      caption: "Aviation history, phone",
      phone: true,
    },
  ],
};

// BuildCoach. Projects and Simple view read from here.
export const buildcoachApp = {
  name: "BuildCoach",
  status: "Live",
  url: "https://buildcoach.azurewebsites.net",
  repo: "https://github.com/muzzammilamirmalick/buildcoach",
  description:
    "An AI coding coach that reviews, explains and helps debug your code in plain words, without writing it for you. Six tools, including a code review that scores readability and suggests fixes with before and after.",
  tech: ["React", "Vite", "C#", "ASP.NET Core", "Claude API", "Azure", "xUnit"],
  highlights: [
    "Six tools behind one shared request path: plan, explain, review, translate, debug and comment",
    "Live on Azure App Service, where visitors bring their own API key; per-visitor rate limit",
    "Model replies checked for refusals, cut-off answers and invalid JSON before they reach the page",
    "Endpoint tests with a fake model, run by GitHub Actions",
  ],
  image: {
    src: "/projects/buildcoach/home.webp",
    width: 1200,
    height: 750,
    alt: "The BuildCoach home page, with Pip the guide and the tools to pick from",
  },
};

// MarketPulse. Projects and Quick view read from here.
export const marketpulseApp = {
  name: "MarketPulse",
  status: "Live",
  url: "https://marketpulse-muzz.azurewebsites.net",
  repo: "https://github.com/muzzammilamirmalick/marketpulse",
  description:
    "A stock watchlist that scores news with an LLM and charts sentiment against price, with rule-based signals and alerts.",
  tech: ["C#", "ASP.NET Core", "PostgreSQL", "React", "TypeScript", "Claude API", "Docker"],
  highlights: [
    ".NET background service over swappable data sources, with rate limiting and backoff",
    "Hash-based score cache and an hourly AI budget, so model costs stay capped",
    "83 tests (xUnit and Vitest) run by GitHub Actions on every push",
  ],
  image: {
    src: "/projects/marketpulse/home.webp",
    width: 1200,
    height: 750,
    alt: "The MarketPulse dashboard, charting news sentiment against price for a watchlist",
  },
};

// DocReader. Projects and Quick view read from here.
export const docreaderApp = {
  name: "DocReader",
  status: "Live",
  url: "https://docreader-muzz.azurewebsites.net",
  repo: "https://github.com/muzzammilamirmalick/docreader",
  description:
    "Reads invoices and bank statements into validated records, then flags problems like wrong totals, HST errors and duplicates.",
  tech: ["C#", "ASP.NET Core", "EF Core", "React", "TypeScript", "Claude API"],
  highlights: [
    "Masks account numbers before anything is sent to the model",
    "6 rule-based checks that rerun whenever a field is edited",
    "Identity login, per-user data and rate-limited uploads; 96 tests in GitHub Actions",
  ],
  image: {
    src: "/projects/docreader/history.webp",
    width: 1280,
    height: 800,
    alt: "The DocReader history page, listing sample invoices, receipts and bank statements with their flags",
  },
};

// The two standalone tools in public/tools/. Their windows, Projects and Simple view
// all read from here, so a change made once shows up everywhere.
export const operationsTool = {
  name: "Team Operations Dashboard",
  status: "Built",
  url: "/tools/operations-dashboard.html",
  description:
    "A live operations screen for running a shift. It shows the order breakdown, a daily priority recommendation, alerts, team and breaks, a task board and task assignment. Built from scratch with no libraries. It has light and dark themes and saves its state in the browser.",
  tech: ["HTML", "CSS", "JavaScript"],
  image: {
    src: "/projects/tools/operations-dashboard.webp",
    width: 1200,
    height: 750,
    alt: "The Team Operations Dashboard with sample orders and a priority recommendation",
  },
};

export const trainingTool = {
  name: "Click & Collect Training Simulator",
  status: "Built",
  url: "/tools/training-simulator.html",
  description:
    "An interactive trainer that walks new staff through the order pickup process with hands-on modules and a quiz.",
  tech: ["React"],
  image: {
    src: "/projects/tools/training-simulator.webp",
    width: 1200,
    height: 750,
    alt: "The Click & Collect Training Simulator home page with its list of modules",
  },
};

// My intro video. It opens from the "press me" tag in the corner of the desktop.
// The files are in public/intro/.
export const introVideo = {
  url: "/intro/intro.mp4",
  poster: "/intro/intro-poster.jpg",
  length: "38 sec intro",
};

// To add a project, copy one block and change the values.
// Status can be "Live", "Built", "Working on it" or "Planned". Live and Built projects are
// shown first, then the ones in progress. Planned projects go in the "Coming later" folder.
// To add a video preview, put the file in public/videos/ and
// add a line like this to the project: video: "/videos/my-project.mp4",
// "preview" picks the animated placeholder shown until there is a video.
export const projects = [
  {
    name: mxmApp.name,
    description: mxmApp.description,
    tech: mxmApp.tech,
    status: mxmApp.status,
    url: mxmApp.url,
    codeNote: mxmApp.codeNote,
    highlights: mxmApp.highlights, // Only Simple view lists these.
    // Shows the first screenshot on the card, and opens the MXM project window.
    image: mxmApp.screenshots[0],
    opensApp: "mxm",
    opensLabel: "Screenshots",
    preview: "calendar",
  },
  {
    name: marketpulseApp.name,
    description: marketpulseApp.description,
    tech: marketpulseApp.tech,
    status: marketpulseApp.status,
    url: marketpulseApp.url,
    repo: marketpulseApp.repo,
    highlights: marketpulseApp.highlights,
    image: marketpulseApp.image,
  },
  {
    name: docreaderApp.name,
    description: docreaderApp.description,
    tech: docreaderApp.tech,
    status: docreaderApp.status,
    url: docreaderApp.url,
    repo: docreaderApp.repo,
    highlights: docreaderApp.highlights,
    image: docreaderApp.image,
  },
  {
    name: flightApp.name,
    description: flightApp.description,
    tech: flightApp.tech,
    status: flightApp.status,
    repo: flightApp.repo,
    highlights: flightApp.highlights,
    // Shows the first screenshot on the card, and opens the My Sky project window.
    image: flightApp.screenshots[0],
    opensApp: "flight",
    opensLabel: "Screenshots",
  },
  {
    name: operationsTool.name,
    description: operationsTool.description,
    tech: operationsTool.tech,
    status: operationsTool.status,
    tool: operationsTool.url, // Simple view links straight to the tool.
    image: operationsTool.image,
    opensApp: "operations",
    opensLabel: "Open dashboard",
  },
  {
    name: trainingTool.name,
    description: trainingTool.description,
    tech: trainingTool.tech,
    status: trainingTool.status,
    tool: trainingTool.url, // Simple view links straight to the tool.
    image: trainingTool.image,
    opensApp: "training",
    opensLabel: "Open simulator",
  },
];

// "points" is optional. Leave it out when a job has no details to show.
export const experience = [
  {
    role: ikeaTitle,
    company: "IKEA",
    period: "Aug 2024 to present",
    location: "Burlington",
    points: [
      "Analyzed the evening home delivery staging workflow and traced a loss of 4 to 5 labour hours per shift to two disconnected systems, the delivery platform and the picking system, with no automated data link.",
      "Proposed an automated sync between the two systems and a 3-person picking pod that sorts carts by route. Management adopted it, recovering up to 4 to 5 labour hours per shift.",
      "Built an interactive web simulation of the current and proposed process to present the business case, and a shift operations dashboard in daily use since November 2026.",
      "Led the Click & Collect check-in rollout as store ambassador, and built a React training simulator with hands-on modules and a quiz that onboarded 15+ coworkers.",
    ],
  },
  {
    role: "Founder and Owner",
    company: "MXM Detailing",
    period: "Jan 2022 to present",
    location: "GTA",
    points: [
      "Started with a wagon in my neighbourhood, then grew through door-to-door sales and advertising.",
      "About 1,000 cars detailed for 100+ customers.",
      "Businesses and dealerships on monthly retainers.",
      "Designed and built the business's booking app, live at mxmdetailing.com.",
    ],
  },
  {
    role: "Academic Tutor",
    company: "Tutor Teach",
    period: "Nov 2024 to Feb 2026",
    points: ["Tutored computer science and general subjects."],
  },
  {
    role: "Hour of Code Volunteer",
    company: "Dr. Davey Elementary School",
    period: "Dec 2024 to May 2025",
    location: "Hamilton",
    points: ["Taught elementary students to build their own games with block-based coding."],
  },
  {
    role: "Team Lead",
    company: "Tim Hortons",
    period: "Oct 2022 to Feb 2024",
    location: "Burlington",
    points: [
      "Led shifts of 10 team members in a high-volume store, running daily operations and the guest experience.",
    ],
  },
  {
    role: "Owner",
    company: "Phone and Computer Repair",
    period: "During COVID",
    points: [
      "Repaired phones and computers for customers across the GTA.",
      "Built home office setups so people could keep working remotely.",
      "Ran every part of the business myself, from finding customers to finishing the job.",
    ],
  },
];

export const education = [
  {
    school: "McMaster University",
    program: "Software Engineering Technology Co-op (B.Tech.), through the Mohawk to McMaster bridge program",
    period: "Expected 2030",
  },
  {
    school: "Mohawk College",
    program: "Computer Systems Technology, Software Development (co-op diploma)",
    period: "Expected 2028",
  },
];

// "learning" is shown as its own row. Use an empty list [] when there is nothing to show.
export const skills = [
  {
    group: "Software",
    items: ["C#", "Java", "SQL", "Python", "HTML", "CSS", "JavaScript", "React", "ASP.NET Core"],
    learning: ["C", "C++"],
  },
  {
    group: "Hardware",
    items: ["PC building and repair", "phone repair", "home network setup"],
    learning: ["Raspberry Pi", "ESP32"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "GitHub Actions", "Azure", "Visual Studio", "VS Code", "Linux"],
    learning: [],
  },
];

// When you earn one, change its status and add the date, like this:
// { name: "Microsoft Azure Fundamentals (AZ-900)", status: "Earned", date: "June 2027" },
// Earned ones are listed newest first.
// image and url are optional: a picture of the certificate and the link to verify it.
// Verify links are left out for now and shared when an employer asks.
export const certifications = [
  { name: "Microsoft Certified: Azure Developer Associate (AZ-204)", status: "Earned", date: "November 2026" },
  { name: "Microsoft Certified: Azure AI Fundamentals (AI-900)", status: "Earned", date: "November 2026" },
  {
    name: "Foundational C# with Microsoft",
    status: "Earned",
    date: "November 2026",
    image: "/certifications/foundational-csharp.webp",
  },
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", status: "Earned", date: "October 2026" },
  { name: "CompTIA A+", status: "Earned", date: "June 2024" },
];

// Everything in the MXM Detailing app.
export const detailing = {
  name: "MXM Detailing",
  tagline: "From a wagon to monthly retainers.",
  instagram: "https://www.instagram.com/mxmdetailing/",
  story: [
    { title: "A wagon", text: "Started with a wagon in my neighbourhood.", icon: "wagon" },
    { title: "Door to door", text: "Sold door to door.", icon: "door" },
    { title: "Advertising", text: "Used advertising to grow.", icon: "megaphone" },
    { title: "Retainers", text: "Businesses and dealerships on monthly retainers.", icon: "building" },
  ],
  stats: [
    { value: 1000, prefix: "About ", label: "cars detailed" },
    { value: 100, suffix: "+", label: "customers" },
    { value: 2022, plain: true, label: "started in the GTA" },
  ],
  services: [
    { name: "Interior", icon: "seat" },
    { name: "Exterior", icon: "car" },
    { name: "Engine bay", icon: "engine" },
    { name: "Disaster detail", icon: "alert" },
    { name: "Ceramic coating", icon: "shield" },
    { name: "Mobile detailing", icon: "van" },
  ],
  // Before and after photos. Each pair gets a button above the slider.
  // To add a pair, put the two JPGs in photos/detailing/, run
  // "python scripts/detailing-photos.py", then add a block here.
  // "label" is the short button text, "caption" sits under the photo.
  beforeAfter: [
    {
      label: "Mini",
      caption: "Interior detail, Mini Cooper",
      before: "/detailing/mini-interior-before.webp",
      after: "/detailing/mini-interior-after.webp",
    },
    {
      label: "Truck",
      caption: "Interior detail, pickup truck",
      before: "/detailing/truck-interior-before.webp",
      after: "/detailing/truck-interior-after.webp",
    },
    {
      label: "Subaru",
      caption: "Engine bay detail, Subaru",
      before: "/detailing/subaru-engine-before.webp",
      after: "/detailing/subaru-engine-after.webp",
      wide: true,
    },
    {
      label: "Tiguan",
      caption: "Interior detail, VW Tiguan",
      before: "/detailing/tiguan-interior-before.webp",
      after: "/detailing/tiguan-interior-after.webp",
    },
  ],
};

