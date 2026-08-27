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

export type VisualKind = "product" | "abstract";

export type StoreLinkItem = {
  label: string;
  href: string;
};

export type CaseImageGroup = "iphone" | "play" | "windows" | "landing";

export type CaseImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  group?: CaseImageGroup;
};

export type RelatedLink = {
  label: string;
  href: string;
  note?: string;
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
  relatedLinks?: RelatedLink[];
  icon?: CaseImage;
  iconLight?: CaseImage;
  cover?: CaseImage;
  screenshots?: CaseImage[];
  visualKind?: VisualKind;
  bench?: {
    kind: BenchKind;
    caption: string;
  };
};

const phoneShot = { width: 1242, height: 2208, group: "iphone" as const };
const playShot = { width: 333, height: 592, group: "play" as const };
const windowsShot = { width: 1920, height: 1020, group: "windows" as const };
const yotripShot = { width: 1020, height: 2208 };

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
      {
        label: "Site",
        href: "https://www.apnabillbook.com",
      },
    ],
    relatedLinks: [
      {
        label: "Thermal printer plugin",
        href: "https://github.com/Princeofnorth06/apna_billbook_flutter_thermal_printer",
        note: "Plugin repository — not the full BillBook app.",
      },
    ],
    closingNote:
      "Also worked on Apna Driver — authentication, delivery tracking, task assignment, route management, and push notifications (Flutter, Firebase, REST).",
    visualKind: "product",
    cover: {
      src: "/projects/billbook/official-landing.jpg",
      alt: "Apna BillBook dashboard, invoice settings, and POS across devices",
      width: 1200,
      height: 630,
      group: "landing" as const,
    },
    icon: {
      src: "/projects/billbook/icon.jpg",
      alt: "Apna BillBook app icon",
      width: 1024,
      height: 1024,
    },
    screenshots: [
      {
        src: "/projects/billbook/screen-01.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/screen-02.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/screen-03.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/screen-04.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/screen-05.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/screen-06.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/screen-07.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/screen-08.png",
        alt: "Apna BillBook official App Store screenshot",
        ...phoneShot,
      },
      {
        src: "/projects/billbook/play-00.webp",
        alt: "Apna BillBook official Play Store screenshot",
        ...playShot,
      },
      {
        src: "/projects/billbook/play-01.webp",
        alt: "Apna BillBook official Play Store screenshot",
        ...playShot,
      },
      {
        src: "/projects/billbook/play-02.webp",
        alt: "Apna BillBook official Play Store screenshot",
        ...playShot,
      },
      {
        src: "/projects/billbook/play-03.webp",
        alt: "Apna BillBook official Play Store screenshot",
        ...playShot,
      },
      {
        src: "/projects/billbook/play-04.webp",
        alt: "Apna BillBook official Play Store screenshot",
        ...playShot,
      },
      {
        src: "/projects/billbook/play-05.webp",
        alt: "Apna BillBook official Play Store screenshot",
        ...playShot,
      },
      {
        src: "/projects/billbook/play-06.webp",
        alt: "Apna BillBook official Play Store screenshot",
        ...playShot,
      },
      {
        src: "/projects/billbook/windows-01.jpg",
        alt: "Apna BillBook official Microsoft Store screenshot",
        ...windowsShot,
      },
      {
        src: "/projects/billbook/windows-02.jpg",
        alt: "Apna BillBook official Microsoft Store screenshot",
        ...windowsShot,
      },
      {
        src: "/projects/billbook/windows-03.jpg",
        alt: "Apna BillBook official Microsoft Store screenshot",
        ...windowsShot,
      },
      {
        src: "/projects/billbook/official-landing.jpg",
        alt: "Apna BillBook official landing graphic",
        width: 1200,
        height: 630,
        caption: "Official landing",
        group: "landing",
      },
    ],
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
    storeNote:
      "iOS live on the App Store. Android is under Google Play review — not live.",
    relatedLinks: [
      {
        label: "yotrip.com",
        href: "https://yotrip.com",
        note: "Official site — not a store listing.",
      },
    ],
    visualKind: "product",
    icon: {
      src: "/projects/yotrip/icon.jpg",
      alt: "YoTrip app icon",
      width: 1024,
      height: 1024,
    },
    screenshots: [
      {
        src: "/projects/yotrip/home.jpg",
        alt: "YoTrip home screen",
        caption: "Home",
        ...yotripShot,
      },
      {
        src: "/projects/yotrip/flight.jpg",
        alt: "YoTrip flight screen",
        caption: "Flight",
        ...yotripShot,
      },
      {
        src: "/projects/yotrip/hotel.jpg",
        alt: "YoTrip hotel screen",
        caption: "Hotel",
        ...yotripShot,
      },
      {
        src: "/projects/yotrip/car.jpg",
        alt: "YoTrip car screen",
        caption: "Car",
        ...yotripShot,
      },
      {
        src: "/projects/yotrip/cruise.jpg",
        alt: "YoTrip cruise screen",
        caption: "Cruise",
        ...yotripShot,
      },
      {
        src: "/projects/yotrip/menu.jpg",
        alt: "YoTrip menu screen",
        caption: "Menu",
        ...yotripShot,
      },
      {
        src: "/projects/yotrip/tour.jpg",
        alt: "YoTrip tour screen",
        caption: "Tour",
        ...yotripShot,
      },
    ],
    bench: {
      kind: "travel",
      caption:
        "YoTrip · iOS on the App Store · Android under review",
    },
  },
  {
    slug: "classniti",
    title: "ClassNiti",
    selectedLabel: "ClassNiti",
    association: "Independent",
    platforms: [],
    overview:
      "Independent classroom product: role-based auth, dashboards, attendance, fees, timetable, notifications, and desktop–mobile sync. Not publicly deployed.",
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
    outcome: "Independent work. Not publicly deployed.",
    storeNote:
      "Not publicly deployed. No App Store, Play Store, or public website.",
    visualKind: "abstract",
    icon: {
      src: "/projects/classniti/icon-dark.png",
      alt: "ClassNiti app icon",
      width: 1024,
      height: 1024,
    },
    iconLight: {
      src: "/projects/classniti/icon-light.png",
      alt: "ClassNiti app icon on white",
      width: 1024,
      height: 1024,
    },
    bench: {
      kind: "console",
      caption: "ClassNiti · Independent · not publicly deployed",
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
    relatedLinks: [
      {
        label: "police",
        href: "https://github.com/Princeofnorth06/police",
        note: "Public Flutter repository named police. Stock README — not a store listing, and not product screenshots.",
      },
    ],
    visualKind: "abstract",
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
