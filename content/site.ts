export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  location?: string;
  bullets: string[];
  quietLine?: string;
};

export type SkillGroup = {
  id: "primary" | "data" | "secondary";
  label: string;
  items: string[];
};

export type AchievementItem = {
  title: string;
  detail?: string;
  dates?: string;
};

export type EducationItem = {
  degree: string;
  field: string;
  institution: string;
  affiliation: string;
  dates: string;
  detail: string;
};

export const site = {
  name: "Prince Dubey",
  jobTitle: "Flutter Developer & Full-Stack Mobile Developer",
  location: {
    locality: "Rudrapur",
    region: "Uttarakhand",
    country: "India",
    label: "Rudrapur, Uttarakhand, India",
  },
  phone: {
    display: "+91-8006644674",
    href: "tel:+918006644674",
  },
  email: "princedubey80066@gmail.com",
  linkedin: "https://linkedin.com/in/prince-dubey-784a28229",
  github: "https://github.com/Princeofnorth06",
  portrait: {
    src: "/prince/portrait.jpg",
    alt: "Prince Dubey",
    width: 1024,
    height: 1536,
  },
  desk: {
    src: "/prince/desk.png",
    alt: "Prince Dubey at a desk coding on a laptop",
    width: 1402,
    height: 1122,
  },
  /**
   * Public site origin. Empty until a domain is configured.
   * Do not invent a hostname for metadata, sitemap, or Open Graph.
   */
  siteUrl: "",
  /** Unset: Resume is omitted from nav and there is no download. */
  resumeUrl: undefined as string | undefined,
  hero: {
    kicker: "FLUTTER DEVELOPER & FULL-STACK MOBILE DEVELOPER",
    sentence:
      "I build production cross-platform apps for Android, iOS, and Windows, with independent full-stack work on ClassNiti.",
    chips: [
      "Apna Softwares",
      "UP Police",
      "ClassNiti",
      "Rudrapur, Uttarakhand",
    ],
  },
  bench: {
    kicker: "ON THE BENCH",
    heading: "Three products on the bench.",
  },
  classnitiSlice: {
    kicker: "INDEPENDENT",
    status: "Independent project. Not publicly deployed.",
    title: "ClassNiti",
    applicationLabel: "Flutter",
    backendLabel: "Node",
    applicationLine:
      "Role-based auth, dashboards, attendance, fees, timetable, notifications, and desktop–mobile sync on Flutter.",
    backendLine:
      "Node.js, Express, PostgreSQL, Prisma, Socket.io, and FCM — REST plus realtime, with Firebase in the stack.",
  },
} as const;

const allNavItems: NavItem[] = [
  { label: "Work", href: "/#bench" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
  {
    label: "GitHub",
    href: site.github,
    external: true,
  },
];

export const navItems: NavItem[] = allNavItems.filter((item) => {
  if (item.label === "Resume") return Boolean(site.resumeUrl);
  return true;
});

export const experience: ExperienceItem[] = [
  {
    company: "Apna Softwares Pvt. Ltd.",
    role: "Flutter Developer",
    dates: "Aug 2024 – Present",
    location: "Noida / Remote",
    bullets: [
      "Apna BillBook — enterprise billing and inventory for Android, iOS, and Windows. Offline-first. GST, taxation, customers, purchase, sales, variants, reporting, and KOT. Printers over Bluetooth, USB, and network. Catalogs of 10,000+ products. Zero data loss on connectivity drops. Reusable widgets, modular UI, performance work, debugging, and production releases.",
    ],
    quietLine:
      "Apna Driver — authentication, delivery tracking, task assignment, route management, and push notifications. Flutter, Firebase, REST.",
  },
  {
    company: "UP Police, Sonbhadra",
    role: "Flutter Application Developer",
    dates: "Apr 2024 – May 2024",
    bullets: [
      "2024 General Elections logistics on Android: GPS, accommodation, deployment tracking, polling station allocation, low-network operation, and on-time deploy.",
      "Certificate of Excellence, SP Sonbhadra.",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    id: "primary",
    label: "Application",
    items: ["Flutter", "Dart", "GetX", "Provider"],
  },
  {
    id: "data",
    label: "Data & realtime",
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "SQLite",
      "Drift",
      "Firebase",
      "REST",
      "Socket.io",
    ],
  },
  {
    id: "secondary",
    label: "Practice",
    items: [
      "CI/CD",
      "Unit Testing",
      "Widget Testing",
      "Git",
      "GitHub",
      "Postman",
      "Android Studio",
      "VS Code",
      "Agile/Scrum",
    ],
  },
];

export const achievements: AchievementItem[] = [
  { title: "SIH 2024 Finalist" },
  {
    title: "Certificate of Excellence",
    detail: "SP Sonbhadra, UP Police election logistics",
  },
  {
    title: "GDSC Flutter Lead",
    detail: "REC Sonbhadra",
    dates: "2023–2025",
  },
  {
    title: "UMMED volunteer educator",
    detail: "JEE",
  },
];

export const education: EducationItem = {
  degree: "B.Tech",
  field: "Computer Science and Engineering",
  institution: "REC Sonbhadra",
  affiliation: "AKTU",
  dates: "Nov 2021–Jun 2025",
  detail: "CGPA 8.0/10",
};

export type RelatedLink = {
  label: string;
  href: string;
  note?: string;
};

export const otherGithub: RelatedLink[] = [
  {
    label: "todo_getx",
    href: "https://github.com/Princeofnorth06/todo_getx",
    note: "Public Flutter repository. Stock README — not a shipped case study.",
  },
  {
    label: "QuizApp",
    href: "https://github.com/Princeofnorth06/QuizApp",
    note: "Public Flutter repository. Stock README — not a shipped case study.",
  },
];

export const mailto = `mailto:${site.email}`;
