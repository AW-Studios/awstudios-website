// Everything on the AW Studios homepage. Add an app here and it appears on the site.

export const studio = {
  name: "AW Studios",
  tagline: "Private, honest apps for Android, and open-source tools.",
  description:
    "AW Studios is an independent studio making privacy-first Android apps and open-source software. No ads, no trackers, no accounts.",
  email: "support@awstudios.dev",
  github: "https://github.com/AW-Studios",
  play: "https://play.google.com/store/apps/developer?id=AW+Studios",
};

export type AppStatus = "live" | "soon" | "open-source";

export type App = {
  name: string;
  tagline: string;
  description: string;
  platform: string;
  status: AppStatus;
  /** Square icon under /public, or null for a lettered tile. */
  icon: string | null;
  /** Tile colours when there's no icon. */
  tint?: [string, string];
  links: { label: string; href: string; primary?: boolean }[];
};

/** Apps for people: what we ship on Google Play (and soon will). */
export const apps: App[] = [
  {
    name: "Wird",
    tagline: "Islamic habits & dhikr, anchored to prayer",
    description:
      "A calm habit tracker scheduled around the five daily prayers. Every habit has a hadith behind it. Offline, no account, no ads.",
    platform: "Android",
    status: "live",
    icon: "/images/wird.png",
    links: [{ label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=io.wird.app", primary: true }],
  },
  {
    name: "Lockra",
    tagline: "Lock your apps. Keep your notifications private.",
    description:
      "A privacy-first app lock with its own PIN, private notifications, a privacy check and lend mode. Built for Samsung Galaxy.",
    platform: "Android",
    status: "soon",
    icon: "/lockra/favicon.svg",
    links: [{ label: "Learn more", href: "/lockra", primary: true }],
  },
  {
    name: "Fenn",
    tagline: "The AI planner built for ADHD brains",
    description:
      "Say what's on your mind and Fenn turns it into small, doable steps, with a gentle Focus Mode that never judges.",
    platform: "Android",
    status: "soon",
    icon: null,
    tint: ["#F97316", "#EC4899"],
    links: [],
  },
];

/** Open source: code anyone can read, use and improve. */
export const openSource: App[] = [
  {
    name: "Secure Backup",
    tagline: "Encrypted backups you can actually restore",
    description:
      "Zero-knowledge desktop backup for Windows and Linux. Folders are encrypted with AES-256-GCM on your computer before anything is synced.",
    platform: "Rust · Windows & Linux · MIT",
    status: "open-source",
    icon: null,
    tint: ["#0EA5E9", "#6366F1"],
    links: [
      { label: "Website", href: "/securebackup", primary: true },
      { label: "Source", href: "https://github.com/abdulwalidal/secure-backup" },
    ],
  },
  {
    name: "PeekID",
    tagline: "Know who messaged you. Never what they said.",
    description:
      "Replaces WhatsApp notification text with “sent you a message”, so only the sender's name shows. No internet, no storage, no root.",
    platform: "Kotlin · Android",
    status: "open-source",
    icon: null,
    tint: ["#22C55E", "#0EA5E9"],
    links: [{ label: "Source", href: "https://github.com/AW-Studios/PeekID", primary: true }],
  },
  {
    name: "Flightdeck",
    tagline: "HyperX Cloud Flight battery in your Linux tray",
    description:
      "A tiny Rust tray app that reads your headset's battery straight from the USB dongle. No proprietary software needed.",
    platform: "Rust · Linux",
    status: "open-source",
    icon: null,
    tint: ["#A855F7", "#F43F5E"],
    links: [{ label: "Source", href: "https://github.com/abdulwalidal/flightdeck", primary: true }],
  },
];

export const principles = [
  { title: "Private by default", text: "Your data stays on your device. No accounts, no analytics, no tracking SDKs." },
  { title: "No ads. Ever.", text: "We don't sell your attention. Apps are free, or a fair one-time price." },
  { title: "Open where it counts", text: "Much of our code is public on GitHub, so you can check what it does." },
  { title: "Small and fast", text: "Lightweight apps that do one job well and respect your battery." },
];

export const developer = {
  name: "Abdul Wali Dal",
  role: "Founder & developer",
  photo: "/images/abdul.jpg",
  bio: [
    "Hi, I'm Abdul Wali. I build everything at AW Studios, from Android apps to backend services and desktop tools.",
    "I'm a backend developer and a software engineering student (class of 2027). I make the apps I want on my own phone: useful, quiet, and honest about what they do with your data.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/abdulwalidal" },
    { label: "AW Studios on GitHub", href: "https://github.com/AW-Studios" },
    { label: "Email", href: "mailto:support@awstudios.dev" },
  ],
};
