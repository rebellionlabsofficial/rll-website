// Site content in one place. Keep PADLR. facts general (what the app does,
// not counts of countries, languages or tests) so nothing here goes stale
// when the app grows. Live numbers come from src/lib/padlr-stats.ts instead.

const PADLR_SITE = "https://playpadlr.app";

// PADLR. on the App Store, as a campaign link (ct=rll-site) so installs from this site show in App Store Connect.
const APP_STORE_URL = "https://apps.apple.com/app/padlr/id6759811329?pt=128588531&ct=rll-site&mt=8";

/** The main PADLR. call to action: the App Store. */
export const PADLR_CTA = { href: APP_STORE_URL, label: "Download PADLR.", short: "Get the app" };

export const SITE = {
  name: "Rebel Lion Labs",
  short: "RL Labs",
  tagline: "Websites for businesses and clubs, and practical AI.",
  // Home page <title>. Other pages use "<page title> | Rebel Lion Labs".
  title: "Rebel Lion Labs | Web Design and AI Set-up in Cork, Ireland",
  description:
    "Rebel Lion Labs is a Cork studio building websites for businesses and clubs all over Ireland, and setting up ChatGPT, Claude or Copilot for teams. Free first chat.",
  url: "https://rebellionlabs.app",
  // Forwarded to our Gmail inbox by Cloudflare Email Routing.
  email: "levent@rebellionlabs.app",
  location: "Cork, Ireland",
  linkedin: "https://www.linkedin.com/company/rebel-lion-labs/",
  instagram: "https://www.instagram.com/rebel.lion.labs/",
  facebook: "https://www.facebook.com/profile.php?id=61594537967580",
} as const;

export const FOUNDER = {
  name: "Levent Arslan",
  role: "Founder",
  // Drop a square photo into public/ and set its path here, e.g. "/levent.jpg".
  photo: null as string | null,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Clubs", href: "/clubs" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// Prices are fixed set-up fees, approved for the 2027 offer. Every website
// includes care at €49 a month. "price" is the lowest set-up price in each
// service, used for the structured data; "priceLine" is what the cards show.
export const CARE = {
  price: 49,
  yearlyPrice: 588,
  summary:
    "Comes with every website at €49 a month: hosting, domain renewal, security updates, backups and up to 30 minutes of changes a month.",
  includes: [
    "Hosting",
    "Domain renewal",
    "Security updates",
    "Backups",
    "Up to 30 minutes of changes a month",
  ],
} as const;

export const SERVICES = [
  {
    id: "websites",
    icon: "globe",
    title: "Business websites",
    ask: "Ask about a website",
    summary:
      "A fast, good-looking website for your local business that tells people what you do and makes it easy to get in touch. For trades, accountants, engineers, restaurants and any other small business.",
    includes: [
      "Up to six pages, designed for phones first, with your logo, colours and photos",
      "Enquiry form that sends messages straight to your inbox",
      "Google Search basics and your Google Business Profile set up",
      "Privacy notice, security settings and accessibility checks done properly",
      "Care at €49 a month comes with every website, so the site stays online, secure and up to date",
    ],
    packages: [
      {
        name: "Business website",
        price: 995,
        unit: "set-up",
        description:
          "Up to six pages, for local businesses of any kind.",
      },
      {
        name: "Care",
        price: CARE.price,
        unit: "a month",
        description: CARE.summary,
      },
    ],
    price: 995,
    priceLine: "€995 set-up, then €49 a month for care",
    extra:
      "Care at €49 a month comes with every website, not as an optional extra. Anything unusual gets a written quote.",
  },
  {
    id: "clubs",
    icon: "trophy",
    title: "Club websites",
    ask: "Ask about a club website",
    summary:
      "A website for your GAA, rugby, soccer or similar sports club that works with the tools you already use, and that someone keeps looking after.",
    includes: [
      "Links to the systems your club already uses, such as Foireann, Clubforce, ClubZap and Sportlomo",
      "A sponsors page, fixtures and results links, and we post your news for you",
      "Built for phones first, because that's how members read it",
      "Care at €49 a month comes with every website, so the domain, security and backups are looked after",
    ],
    packages: [
      {
        name: "Club website",
        price: 395,
        unit: "set-up",
        description:
          "For GAA, rugby, soccer and similar clubs.",
        founding:
          "Our first club pays no set-up fee for the €395 club website, in return for being our case study. Care is still €49 a month.",
      },
      {
        name: "Care",
        price: CARE.price,
        unit: "a month",
        description: `${CARE.summary} Clubs can pay yearly: €${CARE.yearlyPrice}.`,
      },
    ],
    price: 395,
    priceLine: "€395 set-up (no set-up fee for our first club)",
    extra:
      "Care at €49 a month comes with every website. Anything unusual gets a written quote. Golf clubs have their own package.",
  },
  {
    id: "golf",
    icon: "flag",
    title: "Golf club websites",
    ask: "Ask about a golf club website",
    summary:
      "A website that does a business's job: it sells green fees, society outings and memberships to visitors, works with your tee booking, and someone keeps looking after it.",
    includes: [
      "Course, visitor and green-fee pages, with your booking button where visitors look for it",
      "Society and group outing, membership and competition pages",
      "Your tee-booking system stays, such as BRS Golf or MasterScoreboard",
      "A sponsors page, and we post your news, results and photos for you",
      "Care at €49 a month comes with every website, so the domain, security and backups are looked after",
    ],
    packages: [
      {
        name: "Golf club website",
        price: 995,
        unit: "set-up",
        description:
          "Course, visitor, green-fee, society and membership pages, plus your tee-booking link. The same price as a business website.",
      },
      {
        name: "Care",
        price: CARE.price,
        unit: "a month",
        description: `${CARE.summary} Clubs can pay yearly: €${CARE.yearlyPrice}.`,
      },
    ],
    price: 995,
    priceLine: "€995 set-up, then €49 a month for care",
    extra:
      "Care at €49 a month comes with every website. Anything unusual gets a written quote.",
  },
  {
    id: "ai",
    icon: "sparkles",
    title: "AI set-up for your team",
    ask: "Ask about AI",
    summary:
      "We set up ChatGPT Business or Claude Team (or Microsoft Copilot, if you already have Microsoft 365) for your team, write your AI use policy and train everyone. Done remotely.",
    includes: [
      "ChatGPT Business or Claude Team set up properly, or Microsoft Copilot if you already have Microsoft 365",
      "Connected to your files and email where that makes sense",
      "Your AI use policy, written with you",
      "One 90-minute live training session online, in the evening",
    ],
    packages: [
      {
        name: "AI set-up for your team",
        price: 1950,
        unit: "set-up",
        description:
          "Done remotely. We set up the tool, connect it to your files and email where sensible, write your AI use policy and run one 90-minute live training session online in the evening.",
        founding:
          "The first 3 clients pay €950, in return for a written testimonial.",
      },
    ],
    price: 1950,
    priceLine: "€1,950 set-up (first 3 clients €950)",
    extra:
      "Your ChatGPT, Claude or Copilot subscriptions are paid to the provider. Anything unusual gets a written quote.",
  },
] as const;

// True while the studio isn't registered for VAT. Change this line if that changes.
export const VAT_NOTE =
  "We're not registered for VAT, so no VAT is added to these prices.";

export const PRICE_NOTE =
  "Our prices are set. If your project is unusual, you get a written quote after our first chat, before any work starts.";

export const PROCESS = [
  {
    title: "Free chat",
    description:
      "A 20-minute phone or video call. You tell us what you need, and we tell you honestly whether we can help.",
  },
  {
    title: "Written plan",
    description:
      "The plan, the price and the timeline are written down before any work starts, so there are no surprises.",
  },
  {
    title: "Build",
    description:
      "Regular check-ins while we build, so you see progress and can change direction early.",
  },
  {
    title: "Launch and handover",
    description:
      "We show you how it all works. Care runs month to month, with no minimum term. If you leave, we hand everything over: your domain and content are always in your name.",
  },
] as const;

export const STRENGTHS = [
  {
    icon: "message-square",
    title: "Plain English",
    description:
      "No jargon. You'll know what you're paying for, why it matters and what happens next.",
  },
  {
    icon: "shield-check",
    title: "Security built in",
    description:
      "Our background is in tech and cybersecurity, so tools are set up properly and privacy and GDPR are part of the plan from the start.",
  },
  {
    icon: "gauge",
    title: "Fast and findable",
    description:
      "Sites load quickly on phones and are set up so Google can understand them.",
  },
  {
    icon: "map-pin",
    title: "Local",
    description:
      "Based in Cork, and working with businesses and clubs all over Ireland by phone and video call.",
  },
] as const;

type ProjectKind = "Website" | "App" | "AI";

interface Project {
  slug: string;
  name: string;
  kinds: readonly ProjectKind[];
  summary: string;
  /** Live address. Leave null until the site launches. */
  url: string | null;
  /** Our own page about the project, if it has one. */
  page?: string;
  /** App Store link, for app projects once they're live. */
  app?: string | null;
  /** A short quote from the client, once they've given one. */
  review?: { quote: string; name: string };
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "padlr",
    name: "PADLR.",
    kinds: ["App", "Website"],
    summary:
      "Our own padel app for iPhone: skill ratings, match logging and finding players, with its website at playpadlr.app. Built and shipped by us, start to finish.",
    url: PADLR_SITE,
    page: "/work/padlr",
    app: APP_STORE_URL,
  },
  {
    slug: "mike-lynch-electrical",
    name: "ML Electrical",
    kinds: ["Website"],
    summary:
      "A new website for ML Electrical, a registered electrical contractor in Cork: services for homes and businesses, the areas they cover, their Facebook reviews, their latest jobs from Instagram and a quote form.",
    url: "https://mlelectrical.ie",
  },
  {
    slug: "your-best-life",
    name: "Your Best Life",
    kinds: ["AI"],
    summary:
      "Helped the team behind Cork's Your Best Life wellness events bring ChatGPT into their workflow: brainstorming event ideas, planning what happens on the day and developing new business ideas.",
    url: "https://www.yourbestlife.ie",
  },
  {
    slug: "all-about-cork",
    name: "All About Cork",
    kinds: ["AI"],
    summary:
      "Set up ChatGPT for All About Cork, the Cork lifestyle and news site, to help with ideas for events, planning them out and expanding on new business ideas.",
    url: "https://allaboutcork.ie",
  },
  {
    slug: "rebel-lion-labs",
    name: "Rebel Lion Labs",
    kinds: ["Website"],
    summary:
      "This site. It scores 100 for accessibility, best practices and SEO in Google's Lighthouse checks.",
    url: "https://rebellionlabs.app",
  },
];

export const PADLR = {
  name: "PADLR.",
  tagline: "Your Rating. Your Game. Your Community.",
  summary: "The padel app for ratings, matches and finding players.",
  about:
    "PADLR. is an app for padel players. It gives you a skill rating on a 0–7 scale that updates after every confirmed competitive match and shows you why it moved. You can also log matches, find players near you, join open games and climb the leaderboards. The rating runs on OpenSkill, a Bayesian system built for team sports.",
  appStoreUrl: APP_STORE_URL,
  links: {
    website: PADLR_SITE,
    blog: `${PADLR_SITE}/blog/`,
    support: `${PADLR_SITE}/docs/support/`,
    privacy: `${PADLR_SITE}/docs/privacy/`,
    terms: `${PADLR_SITE}/docs/terms/`,
    eula: `${PADLR_SITE}/docs/eula/`,
  },
  // What the build involved: no counts, so it never needs updating.
  build: [
    {
      title: "Native iPhone app",
      description: "Built in SwiftUI, with a Firebase backend.",
    },
    {
      title: "A rating people trust",
      description:
        "A Bayesian rating engine for doubles, covered by automated tests and explained in plain language after every match.",
    },
    {
      title: "Marketing site and blog",
      description:
        "playpadlr.app, with guides and tools, built to rank for padel searches.",
    },
  ],
  features: [
    {
      icon: "badge-check",
      title: "Trusted Ratings",
      short: "A 0–7 rating that shows you why it moved.",
    },
    {
      icon: "zap",
      title: "Quick Match Logging",
      short: "Singles or doubles, set by set, confirmed by an opponent.",
    },
    {
      icon: "messages",
      title: "Social Feed",
      short: "Results and milestones from the players you follow.",
    },
    {
      icon: "trophy",
      title: "Leaderboards",
      short: "See where you rank among friends, at your club and beyond.",
    },
    {
      icon: "user-search",
      title: "Discover Players",
      short: "Find players near you at your level.",
    },
    {
      icon: "award",
      title: "Badges",
      short: "Earn them for milestones, streaks and more.",
    },
    {
      icon: "calendar-check",
      title: "Open Games",
      short:
        "Set up a game or join one nearby. You book the court with the venue.",
    },
    {
      icon: "message-circle",
      title: "Messaging",
      short: "Direct messages and group chats for your matches.",
    },
  ],
  socials: [
    {
      label: "Instagram",
      icon: "instagram",
      href: "https://www.instagram.com/playpadlr/",
    },
    {
      label: "TikTok",
      icon: "tiktok",
      href: "https://www.tiktok.com/@playpadlr",
    },
    { label: "X", icon: "x", href: "https://x.com/playPADLR" },
    {
      label: "Facebook",
      icon: "facebook",
      href: "https://www.facebook.com/PlayPADLR",
    },
  ],
} as const;
