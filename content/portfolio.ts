/**
 * Central portfolio content.
 * Edit this file to update personal details, projects, skills, education, certificates and links.
 * Facts here come from Regine's brief, her CV and her repositories' README files.
 * Do not add qualifications, statistics or contributions that have not been confirmed.
 */

export const profile = {
  name: "Regine Javier",
  firstName: "Regine",
  initials: "RJ",
  headline: "BS Information Technology Student",
  degree: "Bachelor of Science in Information Technology Student",
  focus: ["IT Project Management", "Quality Assurance", "UI/UX Design", "Frontend Development"],
  focusLine: "IT Project Management | Quality Assurance | UI/UX Design | Frontend Development",
  tagline: "Designed with purpose. Built with creativity.",
  location: "General Mariano Alvarez, Cavite, Philippines",
  locationShort: "GMA, Cavite",
  university: "Polytechnic University of the Philippines – San Pedro Campus",
  universityShort: "PUP San Pedro",
  heroDescription:
    "I enjoy designing user-friendly interfaces, building responsive websites, testing software, and coordinating projects that turn ideas into practical digital solutions.",
  email: "regineejavier@gmail.com",
  photo: "/images/regine-javier.webp",
  availability: "Open to IT internship / OJT opportunities",
  links: {
    github: "https://github.com/regine032104",
    linkedin: "https://www.linkedin.com/in/regine-javier-539506425/",
  },
  githubUsername: "regine032104",
  cv: {
    file: "/cv/Regine-Javier-CV.pdf",
    downloadName: "Regine-Javier-CV.pdf",
    pages: ["/cv/page-1.webp", "/cv/page-2.webp"],
  },
} as const;

export const site = {
  title: "Regine Javier | Personal Portfolio",
  description:
    "Portfolio of Regine Javier, a BS Information Technology student at PUP San Pedro with experience in IT project management, quality assurance, UI/UX design and frontend development.",
  keywords: [
    "Regine Javier",
    "portfolio",
    "BS Information Technology",
    "PUP San Pedro",
    "IT project management",
    "quality assurance",
    "UI/UX design",
    "frontend development",
    "React",
    "internship",
    "OJT",
    "Philippines",
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  title: "Get to Know Me",
  paragraphs: [
    "I am a Bachelor of Science in Information Technology student at the Polytechnic University of the Philippines – San Pedro Campus, with academic and project experience in IT project management, quality assurance, UI/UX design, and frontend development.",
    "My experience includes designing responsive web interfaces, testing system functionality, coordinating development activities, gathering requirements, and communicating with project stakeholders.",
    "As the Project Manager and Development Coordinator of TANAW, I oversee project planning, task assignments, team progress, system testing, and project documentation.",
    "I enjoy combining creativity, technology, and organization to develop practical and user-friendly digital solutions. I am committed to continuous learning and improving both my technical and professional skills.",
  ],
  careerObjective: [
    "My goal is to grow as an IT professional by gaining practical experience in project management, quality assurance, UI/UX design, and software development.",
    "I aim to contribute to meaningful projects, collaborate with experienced professionals, and continuously improve my skills while delivering reliable and user-friendly digital solutions.",
  ],
  facts: [
    { label: "Program", value: "BS Information Technology" },
    { label: "University", value: "PUP – San Pedro Campus" },
    { label: "Current role", value: "Project Manager, TANAW" },
    { label: "Based in", value: "General Mariano Alvarez, Cavite" },
  ],
};

export type ServiceKey = "pm" | "qa" | "uiux" | "frontend";

export const services: { key: ServiceKey; code: string; title: string; verb: string; description: string }[] = [
  {
    key: "pm",
    code: "01",
    title: "IT Project Management",
    verb: "Plan",
    description:
      "Project planning, task delegation, team coordination, progress monitoring, requirements gathering, stakeholder communication, and project documentation.",
  },
  {
    key: "qa",
    code: "02",
    title: "Quality Assurance (QA)",
    verb: "Test",
    description:
      "Testing system functionality, identifying software issues, reviewing user flows, evaluating usability, and helping improve software quality.",
  },
  {
    key: "uiux",
    code: "03",
    title: "UI/UX Design",
    verb: "Design",
    description:
      "Designing visually appealing, responsive, accessible, and user-friendly interfaces with attention to visual hierarchy, usability, and user experience.",
  },
  {
    key: "frontend",
    code: "04",
    title: "Frontend Development",
    verb: "Build",
    description:
      "Developing responsive web interfaces, reusable components, and interactive user experiences using modern frontend technologies.",
  },
];

/** Icon keys map to Simple Icons logos in components/TechIcon.tsx; unknown keys fall back to a generic icon. */
export type SkillItem = { name: string; icon?: string };
export type SkillGroup = { title: string; icon: string; items: SkillItem[] };

/** Regine's personal technical skills (from her CV and brief). */
export const technicalSkills: SkillGroup[] = [
  {
    title: "Frontend Development",
    icon: "code",
    items: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "React Router", icon: "reactrouter" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Vite", icon: "vite" },
    ],
  },
  {
    title: "UI/UX Design",
    icon: "pen",
    items: [
      { name: "User Interface Design" },
      { name: "User Experience Design" },
      { name: "Responsive Web Design" },
      { name: "User Flow" },
      { name: "Visual Hierarchy" },
      { name: "Usability" },
    ],
  },
  {
    title: "Quality Assurance",
    icon: "check",
    items: [
      { name: "Manual Testing" },
      { name: "Functional Testing" },
      { name: "User Interface Testing" },
      { name: "Usability Evaluation" },
      { name: "Issue Identification and Reporting" },
      { name: "System Testing" },
      { name: "ZAP", icon: "zap" },
    ],
  },
  {
    title: "Project Management",
    icon: "kanban",
    items: [
      { name: "Project Planning" },
      { name: "Task Delegation" },
      { name: "Requirements Gathering" },
      { name: "Progress Monitoring" },
      { name: "Stakeholder Communication" },
      { name: "Project Documentation" },
      { name: "Development Coordination" },
    ],
  },
  {
    title: "Development Tools",
    icon: "terminal",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Visual Studio Code", icon: "vscode" },
      { name: "Browser Developer Tools", icon: "devtools" },
      { name: "npm", icon: "npm" },
    ],
  },
  {
    title: "Networking",
    icon: "network",
    items: [
      { name: "Basic Network Administration" },
      { name: "LAN Configuration" },
      { name: "IP Addressing" },
      { name: "Connectivity Testing" },
      { name: "Network Troubleshooting" },
    ],
  },
];

/** Technologies that appear across Regine's projects. Shown separately: exposure through project work, not mastery. */
export const projectTechnologies: SkillItem[] = [
  { name: "TypeScript", icon: "typescript" },
  { name: "PHP", icon: "php" },
  { name: "Python", icon: "python" },
  { name: "SQL", icon: "sql" },
  { name: "Laravel", icon: "laravel" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "Electron", icon: "electron" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "React Native", icon: "react" },
  { name: "Expo", icon: "expo" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "MySQL", icon: "mysql" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "SQLite", icon: "sqlite" },
  { name: "Supabase", icon: "supabase" },
  { name: "Docker", icon: "docker" },
  { name: "OpenCV", icon: "opencv" },
  { name: "YOLO11", icon: "ultralytics" },
];

export const deploymentPlatforms: SkillItem[] = [
  { name: "Vercel", icon: "vercel" },
  { name: "Render", icon: "render" },
  { name: "TiDB Cloud", icon: "tidb" },
  { name: "Supabase", icon: "supabase" },
];

export const mcpIntegrations: SkillItem[] = [
  { name: "GitHub", icon: "github" },
  { name: "Supabase", icon: "supabase" },
  { name: "Vercel", icon: "vercel" },
  { name: "Render", icon: "render" },
  { name: "TiDB Cloud", icon: "tidb" },
];

export const professionalSkills = [
  { name: "Leadership", icon: "flag" },
  { name: "Team Collaboration", icon: "users" },
  { name: "Communication", icon: "message" },
  { name: "Problem-Solving", icon: "puzzle" },
  { name: "Critical Thinking", icon: "brain" },
  { name: "Time Management", icon: "clock" },
  { name: "Organization", icon: "layers" },
  { name: "Adaptability", icon: "shuffle" },
  { name: "Attention to Detail", icon: "scan" },
  { name: "Decision-Making", icon: "split" },
] as const;

export type ProjectImage = { src: string; alt: string; width: number; height: number; device?: "desktop" | "mobile" };

export type Project = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  tagline?: string;
  category: string;
  filters: string[];
  type: string;
  role?: string;
  date?: string;
  repo: string;
  /** GitHub repository name under the portfolio owner's account, used to merge live GitHub data. */
  repoName: string;
  originalRepo?: string;
  live?: { url: string; label: string; note?: string };
  summary: string;
  overview: string[];
  purpose: string;
  problem: string;
  solution: string;
  features: string[];
  /** Detailed feature notes from the repository documentation. */
  featureDetails?: { title: string; text: string }[];
  contributions?: string[];
  technologies: string[];
  stack?: { part: string; tech: string }[];
  notes?: { title: string; items: string[] }[];
  images: ProjectImage[];
  imageNote?: string;
  accent: string;
};

const desk = (src: string, alt: string): ProjectImage => ({ src, alt, width: 1440, height: 900, device: "desktop" });
const phone = (src: string, alt: string): ProjectImage => ({ src, alt, width: 780, height: 1688, device: "mobile" });

export const projects: Project[] = [
  {
    slug: "tanaw",
    number: "01",
    name: "TANAW",
    shortName: "TANAW",
    category: "Academic Capstone Project",
    filters: ["Academic", "Desktop & Web"],
    type: "Tourism Monitoring and Reporting System",
    role: "Project Manager and Development Coordinator",
    date: "2026 – Present",
    repo: "https://github.com/regine032104/TANAW",
    repoName: "TANAW",
    originalRepo: "https://github.com/ggervzsss/TANAW",
    live: {
      url: "https://tanaw-sanpedro.vercel.app/",
      label: "LGU web portal",
      note: "The portal is for authorized LGU personnel, so signing in is required.",
    },
    summary:
      "A tourism monitoring and reporting platform for the City of San Pedro, Laguna, pairing a desktop camera-monitoring app with an LGU web portal.",
    overview: [
      "TANAW is a tourism monitoring and reporting platform developed for the City of San Pedro, Laguna. It supports tourism enterprise reporting, camera-based visitor monitoring, tourism analytics, and local government operations through an integrated desktop application and web portal.",
    ],
    purpose:
      "TANAW connects local visitor monitoring with city reporting. Enterprise operators use a desktop app at their establishment, while LGU personnel use a web portal for account management, operational follow-up, analytics, and report review.",
    problem:
      "Participating tourism enterprises need a way to record visitor activity, and LGU personnel need one shared place to monitor establishments and review the tourism reports those enterprises submit.",
    solution:
      "A desktop app processes camera video on the enterprise computer and keeps local visitor records. A central backend stores shared information for authorized users, and the LGU web portal presents it for monitoring, analytics and final reports.",
    features: [
      "Camera-based visitor monitoring",
      "Visitor counting and occupancy monitoring",
      "Enterprise tourism reporting",
      "Tourism analytics and dashboards",
      "Establishment monitoring",
      "Role-based user access",
      "Local government reporting",
      "Support and notifications",
      "Desktop and web applications",
    ],
    featureDetails: [
      { title: "Camera monitoring", text: "Connect compatible cameras and monitor visitor activity." },
      { title: "Visitor counts", text: "Estimate entry, exit, occupancy, and unique-visitor figures." },
      { title: "Open-space monitoring", text: "Observe people within a selected area of the camera image." },
      { title: "Enterprise reports", text: "Prepare submissions locally and send them for LGU review." },
      { title: "LGU workspaces", text: "Manage accounts, investigate issues, and review activity by role." },
      { title: "Final reports", text: "Consolidate eligible submissions and inspect their sources." },
      { title: "Support and notifications", text: "Follow requests, replies, and operational updates." },
    ],
    contributions: [
      "Lead project planning and development coordination.",
      "Assign tasks and monitor team progress.",
      "Coordinate development cycles and system testing.",
      "Facilitate team meetings and progress reviews.",
      "Communicate with clients, stakeholders, and IT experts.",
      "Gather requirements and document stakeholder feedback.",
      "Manage project documentation and development deliverables.",
      "Coordinate system improvements and project presentations.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Electron",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLite",
      "OpenCV",
      "YOLO11",
      "Leaflet",
      "Recharts",
      "Docker",
    ],
    stack: [
      { part: "Web portal", tech: "React, TypeScript, Vite, Tailwind CSS, Leaflet and Recharts" },
      { part: "Desktop app", tech: "Electron, React, TypeScript, Vite and Tailwind CSS" },
      { part: "Local camera processing", tech: "Python, FastAPI, OpenCV, YOLO11, tracking and appearance matching, SQLite" },
      { part: "Central backend", tech: "Python, FastAPI, SQLAlchemy and Alembic" },
      { part: "Shared data", tech: "PostgreSQL, authenticated APIs and live change notifications" },
      { part: "Local development", tech: "Docker Compose, npm, uv and Git" },
    ],
    notes: [
      {
        title: "Intended users",
        items: [
          "Enterprise operator — configures cameras, monitors visitors, prepares reports, and requests support.",
          "IT Personnel — manages accounts, investigates technical issues, and maintains system settings.",
          "Admin — monitors enterprises on the city map and reviews operational issues and activity.",
          "LGU Staff — reviews submissions, analyzes visitor activity, and prepares final reports.",
        ],
      },
      {
        title: "Privacy and measurement limits",
        items: [
          "Camera video is processed locally and is not uploaded to the central database.",
          "Appearance matching estimates unique visitors without facial recognition.",
          "Visitor figures depend on lighting, camera placement, visibility and configuration, and need validation against representative footage before operational use.",
        ],
      },
    ],
    images: [
      desk("/projects/tanaw-1.webp", "TANAW LGU web portal sign-in screen with the San Pedro welcome arch in the background"),
      phone("/projects/tanaw-mobile.webp", "TANAW LGU web portal sign-in screen on a phone"),
    ],
    imageNote: "The deployed LGU web portal requires an authorized account, so only its public sign-in screen is shown.",
    accent: "#2f7d4f",
  },
  {
    slug: "promise",
    number: "02",
    name: "Promise — Bridal Atelier",
    shortName: "Promise",
    tagline: "Your love story, beautifully dressed.",
    category: "Web Development Project",
    filters: ["Web Development", "E-Commerce"],
    type: "Bridal E-Commerce and Appointment Booking System",
    role: "Frontend Developer and UI Designer",
    date: "January 2026",
    repo: "https://github.com/regine032104/Bridal-Shop",
    repoName: "Bridal-Shop",
    live: { url: "https://promise-bridal-one.vercel.app/", label: "Live website" },
    summary:
      "A modern bridal e-commerce website for exploring gowns, veils and accessories, booking fitting appointments and ordering online.",
    overview: [
      "Promise is a modern bridal e-commerce website that allows customers to explore wedding gowns, veils, accessories, and bridal collections, schedule fitting appointments, and place orders online.",
    ],
    purpose:
      "Give brides one place to explore bridal collections, get help choosing a gown, book a private fitting, and order the finishing pieces online.",
    problem:
      "Choosing a gown involves browsing many styles, comparing options and arranging fittings. Customers need these steps to work together in a clear, responsive experience.",
    solution:
      "A React single-page storefront backed by a Laravel JSON API and MySQL, with filtered collections, a gown-finder guide, comparison, a five-step appointment booking flow, bag and checkout, customer accounts and an admin area.",
    features: [
      "Bridal product catalog",
      "Product filtering and search",
      "Personalized bridal gown recommendations",
      "Bridal gown comparison",
      "Fitting appointment booking",
      "Shopping cart and checkout",
      "Customer accounts",
      "Order tracking",
      "Wedding planning features",
      "Administrative dashboard",
    ],
    featureDetails: [
      { title: "Collections", text: "Gowns, veils, accessories and robes, with filters for silhouette, neckline, fabric, style, size, price and stock, plus search and sorting." },
      { title: "Find My Dream Gown", text: "A nine-question guide that recommends gowns and explains the reasons for each match." },
      { title: "Gown comparison", text: "Up to three gowns side by side." },
      { title: "Appointments", text: "A five-step booking flow — type, date, time, details and review — with per-slot capacity enforced on the server." },
      { title: "Bag and checkout", text: "The server prices every order, checks stock and sizes, and prevents duplicate orders from a double click or retry." },
      { title: "My Bridal Journey", text: "Wedding countdown and milestones, appointments, orders and saved bridal looks in the customer account." },
      { title: "Admin", text: "Dashboard, products with photo upload, orders, appointments, customers and messages." },
    ],
    contributions: [
      "Designed and developed responsive website interfaces.",
      "Created user-friendly product browsing and reservation interfaces.",
      "Developed reusable frontend components.",
      "Worked on shopping cart and checkout interfaces.",
      "Maintained design consistency throughout the website.",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "React Router", "Vite", "PHP", "Laravel", "MySQL", "Sanctum"],
    stack: [
      { part: "Frontend", tech: "React, React Router, Vite, Tailwind CSS, axios" },
      { part: "Backend", tech: "Laravel, PHP, Sanctum bearer tokens, MySQL" },
    ],
    images: [
      desk("/projects/promise-1.webp", "Promise home page with the headline “Your love story begins with the perfect dress” beside a bridal gown photo"),
      desk("/projects/promise-collections.webp", "Promise collections page with product filters and a grid of wedding gowns"),
      desk("/projects/promise-product.webp", "Promise product page with gown gallery, sizes and add-to-bag controls"),
      desk("/projects/promise-findgown.webp", "Promise Find My Dream Gown guide"),
      desk("/projects/promise-appointments.webp", "Promise fitting appointment booking flow"),
      desk("/projects/promise-2.webp", "Promise home page section highlighting bridal collections"),
      phone("/projects/promise-mobile.webp", "Promise home page on a phone"),
    ],
    accent: "#b08d6a",
  },
  {
    slug: "whisk-and-reverie",
    number: "03",
    name: "Whisk & Reverie — Artisan Cake Studio",
    shortName: "Whisk & Reverie",
    tagline: "Sweet moments, beautifully crafted.",
    category: "Personal Web Development Project",
    filters: ["Personal", "Web Development", "E-Commerce"],
    type: "Cake E-Commerce and Ordering System",
    repo: "https://github.com/regine032104/Cake-Shop",
    repoName: "Cake-Shop",
    live: { url: "https://whisk-and-reverie.vercel.app/", label: "Live website" },
    summary:
      "An online cake shop for browsing, customizing and ordering celebration cakes, with an admin studio for products, orders, inventory and payments.",
    overview: [
      "Whisk & Reverie is an online cake shop that allows customers to browse, customize, and order celebration cakes. The system includes a customer storefront and an administrative dashboard for managing products, orders, inventory, and payments.",
    ],
    purpose:
      "Let customers find, design and order celebration cakes online, and give the shop team a private studio to manage the catalogue, orders and payments.",
    problem:
      "Custom cakes depend on many choices — shape, size, flavour and decoration — and on payments made outside the site. Customers need a guided way to order, and staff need to track and verify each order.",
    solution:
      "A React storefront with a step-by-step cake builder and live price estimate, backed by a Laravel JSON API that calculates totals server-side. Staff verify submitted payment references and manage orders in the admin studio.",
    features: [
      "Cake product catalog",
      "Product filtering and search",
      "Interactive cake customization",
      "Custom cake quotation requests",
      "Cake design previews",
      "Shopping cart and checkout",
      "Order tracking",
      "Customer accounts",
      "Inventory management",
      "Payment verification",
      "Administrative dashboard and reports",
    ],
    featureDetails: [
      { title: "Storefront", text: "Browse and filter cakes by price, category, occasion and flavour, save favourites, check out as a guest and track an order." },
      { title: "Cake builder", text: "Choose the shape, size, flavours and decorations, see a live price estimate and an illustrative preview, and upload a reference photo." },
      { title: "Planning and gifting", text: "Cake quiz, flavour guide and serving guide; gift orders support a recipient, card message and hidden prices." },
      { title: "Admin studio", text: "Manage orders and custom requests, verify payments, update products and inventory, and review reports." },
    ],
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Vite",
      "Laravel",
      "PHP",
      "Sanctum",
      "SQLite",
      "TiDB Cloud",
      "Vercel",
      "Render",
    ],
    stack: [
      { part: "Storefront", tech: "React, Vite, Tailwind CSS, Motion, React Router" },
      { part: "API", tech: "Laravel JSON API with Sanctum authentication" },
      { part: "Data", tech: "SQLite for local development, TiDB Cloud in production" },
      { part: "Hosting", tech: "Vercel (storefront) and Render (API)" },
    ],
    notes: [
      {
        title: "Good to know",
        items: [
          "Prices are in Philippine pesos and the API calculates order totals server-side.",
          "Catalogue photos are placeholders credited in the repository.",
        ],
      },
    ],
    images: [
      desk("/projects/whisk-1.webp", "Whisk & Reverie home page with the headline “Cakes that remember the moment”"),
      desk("/projects/whisk-builder.webp", "Whisk & Reverie Design Studio cake builder with shape and size options and a live preview"),
      desk("/projects/whisk-shop.webp", "Whisk & Reverie shop page with filters and cake products"),
      desk("/projects/whisk-findcake.webp", "Whisk & Reverie Find Your Cake quiz"),
      desk("/projects/whisk-track.webp", "Whisk & Reverie order tracking page"),
      phone("/projects/whisk-mobile.webp", "Whisk & Reverie home page on a phone"),
    ],
    accent: "#7a2e45",
  },
  {
    slug: "cohivra",
    number: "04",
    name: "Cohivra",
    shortName: "Cohivra",
    category: "Personal Software Development Project",
    filters: ["Personal", "Web & Mobile"],
    type: "Project Management and Productivity Application",
    repo: "https://github.com/regine032104/Project-Management-Tool",
    repoName: "Project-Management-Tool",
    summary:
      "A web and mobile workspace that keeps projects, tasks, screenshot tickets, documents, meetings, minutes and recordings together.",
    overview: [
      "Cohivra is a web and mobile project management application designed to organize project activities, tasks, issue tickets, documents, meetings, audio recordings, and development feedback in one workspace.",
      "The application combines project management, documentation, quality assurance, and productivity features to support organized development workflows.",
    ],
    purpose:
      "Keep the everyday material of a development project — tasks, issue tickets, documents, meetings and recordings — in one personal workspace on the web and on a phone.",
    problem:
      "Project work is often spread across separate tools for tasks, bug reports, documents and meeting notes, which makes development feedback hard to keep organized.",
    solution:
      "A Next.js web app and a React Native (Expo) app that share design tokens, business rules and a Word-style editor. Work is saved on the device without sign-in, with backup files for moving work and an optional online mode using Supabase.",
    features: [
      "Project management",
      "Task management and tracking",
      "Screenshot-based issue ticketing",
      "Issue descriptions and screenshot annotations",
      "Word-style document editor",
      "Meeting management",
      "Minutes of Meeting (MOM)",
      "Audio recording management",
      "File and reference management",
      "Document import and export",
      "Local data storage and backup",
      "View-only workspace sharing",
      "Web and mobile applications",
      "Optional online mode using Supabase",
    ],
    featureDetails: [
      { title: "Projects and tasks", text: "Status, priority, due date, person and comments; a table with inline editing and a drag-and-drop board on the web." },
      { title: "Tickets", text: "Issue details and requested changes with pasted screenshots, arrows and numbered markup." },
      { title: "Word-style editor", text: "Formatting, lists, checklists, tables, pictures, headers and footers, with DOCX, PDF, Markdown and other downloads." },
      { title: "Meetings and minutes", text: "Agenda, notes and minutes as documents, with action items that become tasks or tickets." },
      { title: "Recordings", text: "Audio recording with consent, pause and resume, plus typed or pasted transcripts." },
      { title: "Backup and sharing", text: "One backup file restores on either app; view-only pages share work without an account." },
    ],
    technologies: ["Next.js", "TypeScript", "React Native", "Expo", "Supabase"],
    stack: [
      { part: "Web", tech: "Next.js app" },
      { part: "Mobile", tech: "React Native (Expo) app for Android and iOS" },
      { part: "Shared packages", tech: "Design tokens, types, business rules, data stores and the Word-style editor" },
      { part: "Optional online mode", tech: "Supabase migrations and access-rule tests" },
    ],
    notes: [
      {
        title: "Where work is kept",
        items: [
          "There is no sign-in in the default mode: the web app saves work in the browser and the phone app saves it on the phone.",
          "The default local mode does not synchronize data between devices; a backup file moves work between computer and phone.",
          "An optional online mode with sign-in and sync uses Supabase.",
        ],
      },
    ],
    images: [
      desk("/projects/cohivra-home.webp", "Cohivra home dashboard with open tasks, project progress and a calendar (sample data)"),
      desk("/projects/cohivra-kanban.webp", "Cohivra Kanban board with tasks grouped by status (sample data)"),
      desk("/projects/cohivra-tasks.webp", "Cohivra project task table with status, priority and due dates (sample data)"),
      desk("/projects/cohivra-workspace.webp", "Cohivra workspace for meetings and documents"),
      desk("/projects/cohivra-settings.webp", "Cohivra settings with backup, sharing and appearance options"),
    ],
    imageNote: "Screenshots were taken from the web app running locally with sample data.",
    accent: "#4f46e5",
  },
];

export const projectFilters = ["All", "Academic", "Web Development", "Personal", "E-Commerce", "Web & Mobile"];

export const education = [
  {
    school: "Polytechnic University of the Philippines – San Pedro Campus",
    credential: "Bachelor of Science in Information Technology (BSIT)",
    level: "Tertiary",
    period: "2023 – Present",
    location: "San Pedro, Laguna, Philippines",
    current: true,
  },
  {
    school: "General Mariano Alvarez Technical High School",
    credential: "Science, Technology, Engineering, and Mathematics (STEM)",
    level: "Senior High School",
    period: "2021 – 2023",
    location: "General Mariano Alvarez, Cavite, Philippines",
  },
  {
    school: "General Mariano Alvarez Technical High School",
    credential: "Technical and Vocational Education (TVE)",
    level: "Junior High School",
    period: "2017 – 2021",
    location: "General Mariano Alvarez, Cavite, Philippines",
  },
];

export const honors = [
  {
    title: "President's Lister",
    subtitle: "Academic Excellence Award",
    institution: "Polytechnic University of the Philippines – San Pedro Campus",
    period: "A.Y. 2023–2024",
    detail: "First and Second Semesters",
  },
  {
    title: "Leadership Award",
    subtitle: "Leadership Award",
    institution: "General Mariano Alvarez Technical High School",
    period: "A.Y. 2022–2023",
  },
];

export type Certificate = {
  title: string;
  organizer: string;
  date: string;
  recognition: string;
  /** Path to the actual certificate image (webp/png/jpg) or PDF in /public/certificates. Leave undefined until provided. */
  file?: string;
};

export const certificates: Certificate[] = [
  {
    title: "2nd Campus DEVCON Roadshow: The Fusion of AI and Blockchain",
    organizer: "Developers Connect Philippines (DEVCON)",
    date: "June 2024",
    recognition: "Certificate of Participation",
  },
  {
    title: "Web Development Seminar: Accoutering Web Developer Prowess",
    organizer: "Polytechnic University of the Philippines – San Pedro Campus",
    date: "July 2024",
    recognition: "Certificate of Participation",
  },
];

export const contact = {
  title: "Let's Work Together",
  description: [
    "I'm open to IT internship opportunities, professional connections, project collaborations, and opportunities to learn and grow.",
    "Feel free to reach out if you would like to discuss my projects or connect with me.",
  ],
};

export const github = {
  username: "regine032104",
  /** Repositories that never appear in the "More on GitHub" list. */
  exclude: ["regine032104"],
};
