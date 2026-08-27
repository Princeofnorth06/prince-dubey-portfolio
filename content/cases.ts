export type StackSplit = {
  application: string[];
  backend: string[];
};

export type Architecture = {
  summary: string;
  stages: string[];
  aside?: string;
};

export type BenchKind = "pos" | "travel" | "console";

export type StoreLinkItem = {
  label: string;
  href: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  selectedLabel: string;
  association?: string;
  dates?: string;
  platforms: string[];
  overview: string;
  problem?: string;
  role: string;
  features: string[];
  stack: string[];
  stackSplit?: StackSplit;
  architecture?: Architecture;
  challenges?: string[];
  outcome: string;
  storeLinks?: StoreLinkItem[];
  storeNote?: string;
  closingNote?: string;
  bench?: {
    kind: BenchKind;
    caption: string;
  };
};

export const cases: CaseStudy[] = [
  {
    slug: "apna-billbook",
    title: "Apna BillBook",
    selectedLabel: "Apna BillBook",
    association: "Apna Softwares Pvt. Ltd.",
    dates: "Aug 2024 – Present",
    platforms: ["Android", "iOS", "Windows"],
    overview:
      "Enterprise billing and inventory application shipped for Android, iOS, and Windows at Apna Softwares Pvt. Ltd.",
    problem:
      "Billing and inventory have to keep running when connectivity drops, across GST and taxation workflows, printers, and catalogs of 10,000+ products — without losing data.",
    role: "Flutter Developer",
    features: [
      "Offline-first billing and inventory",
      "GST and taxation",
      "Customers, purchase, and sales",
      "Product variants",
      "Reporting",
      "KOT",
      "Printers over Bluetooth, USB, and network",
      "Catalogs of 10,000+ products",
      "Zero data loss on connectivity drops",
      "Reusable widgets and modular UI",
      "Performance work, debugging, and production releases",
    ],
    stack: ["Flutter", "GetX", "SQLite", "Drift", "Firebase"],
    outcome:
      "Production releases on Android, iOS, and Windows. Offline-first operation with zero data loss on connectivity drops.",
    storeLinks: [
      {
        label: "Android",
        href: "https://play.google.com/store/apps/details?id=app.apnabillbook.com",
      },
      {
        label: "iOS",
        href: "https://apps.apple.com/in/app/apna-billbook-billing-pos-app/id6480403753",
      },
      {
        label: "Windows",
        href: "https://apps.microsoft.com/detail/9nzxs0rz8g43",
      },
    ],
    closingNote:
      "Also worked on Apna Driver — authentication, delivery tracking, task assignment, route management, and push notifications (Flutter, Firebase, REST).",
    bench: {
      kind: "pos",
      caption: "POS Terminal · Apna Softwares · Android, iOS, Windows",
    },
  },
  {
    slug: "yotrip",
    title: "YoTrip",
    selectedLabel: "YoTrip",
    association: "Flutter developer — complete frontend",
    platforms: ["Android", "iOS"],
    overview:
      "Complete frontend for a travel booking app on Android and iOS. Frontend only.",
    role: "Flutter developer, complete frontend",
    features: [
      "Ticket booking",
      "Hotel booking",
      "Cruise booking",
      "Car booking",
      "Flight-related booking",
    ],
    stack: ["Flutter", "GetX", "Provider"],
    outcome:
      "iOS is live on the App Store. Android is under Google Play review. Recent work.",
    storeLinks: [
      {
        label: "Available on the App Store",
        href: "https://apps.apple.com/us/app/yotrip/id6801281542",
      },
    ],
    storeNote: "iOS live on the App Store. Android is under Google Play review — not live.",
    bench: {
      kind: "travel",
      caption:
        "Travel Booking · YoTrip · Android, iOS · iOS live on the App Store",
    },
  },
  {
    slug: "classniti",
    title: "ClassNiti",
    selectedLabel: "ClassNiti",
    association: "Independent",
    platforms: [],
    overview:
      "Independent classroom product: role-based auth, dashboards, attendance, fees, timetable, notifications, and desktop–mobile sync. Not live.",
    role: "Independent — Flutter application and Node.js backend",
    features: [
      "Role-based authentication",
      "Dashboards",
      "Attendance",
      "Fees",
      "Timetable",
      "Notifications",
      "Desktop–mobile sync",
      "FCM",
    ],
    stack: [
      "Flutter",
      "GetX",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Firebase",
      "Socket.io",
      "FCM",
    ],
    stackSplit: {
      application: ["Flutter", "GetX", "Firebase", "FCM"],
      backend: ["Node.js", "Express", "PostgreSQL", "Prisma", "Socket.io"],
    },
    architecture: {
      summary:
        "Flutter clients talk to Express and Prisma over REST and Socket.io. PostgreSQL stores data. FCM sits aside for notifications.",
      stages: [
        "Flutter clients",
        "REST + Socket.io",
        "Express / Prisma",
        "PostgreSQL",
      ],
      aside: "FCM",
    },
    outcome: "Independent work. Not live.",
    bench: {
      kind: "console",
      caption: "Classroom Console · ClassNiti · Independent",
    },
  },
  {
    slug: "election-logistics",
    title: "UP Police Election Logistics",
    selectedLabel: "Election Logistics",
    association: "UP Police Sonbhadra",
    dates: "Apr 2024 – May 2024",
    platforms: ["Android"],
    overview:
      "Logistics application for the 2024 General Elections, built for UP Police Sonbhadra on Android.",
    problem:
      "Units needed GPS, accommodation, deployment tracking, and polling station allocation under low-network conditions, with on-time deploy.",
    role: "Flutter Application Developer",
    features: [
      "GPS",
      "Accommodation",
      "Deployment tracking",
      "Polling station allocation",
      "Low-network operation",
      "On-time deploy",
    ],
    stack: ["Flutter"],
    outcome: "Certificate of Excellence, SP Sonbhadra.",
  },
];

export const selectedWork = cases;

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug);
}

export function caseHref(slug: string): string {
  return `/work/${slug}`;
}

export function relatedCases(slug: string): CaseStudy[] {
  return cases.filter((item) => item.slug !== slug);
}

export const benchCases = cases.filter(
  (item): item is CaseStudy & { bench: NonNullable<CaseStudy["bench"]> } =>
    Boolean(item.bench),
);
