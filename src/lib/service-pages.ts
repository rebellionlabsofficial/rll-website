// Content for the focused service pages: /services/<id> for most, and /clubs
// for club websites (which has its own page). Each page's Q&As feed both the
// visible page and the FAQPage structured data, so the two can't drift apart.

import { SERVICES } from "@/lib/constants";

type ServiceId = (typeof SERVICES)[number]["id"];

export interface Faq {
  question: string;
  answer: string;
}

interface Section {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  /** Optional button under the section, for an internal link. */
  link?: { href: string; label: string };
}

export interface ServicePage {
  id: ServiceId;
  /** Where the page lives. Club websites have their own page at /clubs. */
  path: string;
  /** Full <title>, keyword first. */
  metaTitle: string;
  metaDescription: string;
  /** H1, split so the end can be set in the accent style. */
  heading: [string, string];
  intro: string;
  /** Small label above the H1; defaults to the service title. */
  eyebrow?: string;
  /** Heading over the Q&As; defaults to one per service. */
  questionsHeading?: string;
  /** Name and type used in the Service structured data. */
  serviceName: string;
  serviceType: string;
  pricesHeading: string;
  sections: readonly Section[];
  proof?: { heading: string; slugs: readonly string[] };
  faqs: readonly Faq[];
}

export const SERVICE_PAGES: readonly ServicePage[] = [
  {
    id: "websites",
    path: "/services/websites",
    metaTitle: "Small Business Web Design in Ireland from €995 | RL Labs",
    metaDescription:
      "Business websites of up to six pages for €995, built for phones and Google. Care is €49 a month, you get a written quote and you own the site. Free first chat.",
    heading: ["Web design for small businesses", "all over Ireland."],
    intro:
      "We're based in Cork and build websites for local businesses all over Ireland: trades, accountants, engineers, restaurants and any other small business. You get a fast site of up to six pages that works on phones, shows up properly on Google and makes it easy for customers to get in touch. Care at €49 a month comes with every website, so it stays online and up to date.",
    serviceName: "Small business web design",
    serviceType: "Web design",
    pricesHeading: "Business website price",
    sections: [
      {
        heading: "What care covers",
        paragraphs: [
          "Every website comes with care at €49 a month. It isn't optional, because a website that isn't looked after goes stale, and we'd rather yours didn't.",
        ],
        link: {
          href: "/guides/website-cost-ireland",
          label: "What a website costs in Ireland",
        },
        bullets: [
          "Hosting",
          "Domain renewal",
          "Security updates",
          "Backups",
          "Up to 30 minutes of changes a month",
        ],
      },
      {
        heading: "Built to be found on Google",
        paragraphs: [
          "Every site gets the basics right: clear page titles and descriptions, a sitemap, fast loading on phones and your Google Business Profile set up, so customers can find you on Google Maps. That gets you found for your business name and helps with local searches like yours.",
        ],
      },
      {
        heading: "New website or a redesign of your current one",
        paragraphs: [
          "Already have a website that's slow, dated or hard to update? We can rebuild it. When pages move, we redirect the old addresses so you keep the Google rankings you've built up.",
          "We'll look at your current site in the free chat and tell you honestly what makes sense. Anything unusual gets a written quote.",
        ],
      },
      {
        heading: "Based in Cork",
        paragraphs: [
          "We're a Cork studio, so if your business is in Cork city or county we can meet you in person. Everywhere else in Ireland, we work over video calls.",
        ],
        link: { href: "/web-design-cork", label: "Web design in Cork" },
      },
    ],
    proof: {
      heading: "Our work",
      slugs: ["mike-lynch-electrical", "rebel-lion-labs", "padlr"],
    },
    faqs: [
      {
        question: "How much does a small business website cost?",
        answer:
          "A business website of up to six pages is €995 to set up. Every website also has care at €49 a month, which covers hosting, domain renewal, security updates, backups and up to 30 minutes of changes a month. We're not registered for VAT, so no VAT is added.",
      },
      {
        question: "Is care really part of every website?",
        answer:
          "Yes. Care is €49 a month and comes with every website. It covers hosting, domain renewal, security updates, backups and up to 30 minutes of changes a month.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "It usually takes a few weeks. The biggest factor is how quickly we get your wording and photos. You'll get a launch date in your written quote.",
      },
      {
        question: "Do I own my website and domain?",
        answer:
          "Yes. Your domain is registered in your name, and the content and design are yours. Care runs month to month, with no minimum term. If you leave, we hand everything over: your domain and content are always in your name.",
      },
      {
        question: "Can you redesign or update my existing website?",
        answer:
          "Yes. We can rebuild an old site while keeping your Google rankings by redirecting old page addresses. We'll look at your current site in the free chat and tell you what makes sense.",
      },
      {
        question: "Will my website show up on Google?",
        answer:
          "We set up the basics properly: page titles, descriptions, a sitemap, fast loading and your Google Business Profile. That gets you found for your business name and helps with local searches. Ranking for competitive searches takes time and regular content, and nobody can honestly guarantee a position.",
      },
    ],
  },
  {
    id: "clubs",
    path: "/clubs",
    metaTitle: "Club Websites in Cork and Ireland: GAA, Rugby, Golf | RL Labs",
    metaDescription:
      "Club websites from €395 that work with Foireann, Clubforce, ClubZap, Sportlomo and tee booking, looked after for €49 a month. Our first club pays no set-up fee.",
    heading: ["A club website that", "stays alive."],
    intro:
      "We build websites for GAA, rugby, soccer and other clubs, and for golf clubs. They work with what your club already uses, and for €49 a month we look after them, so they don't go stale when a volunteer moves on.",
    serviceName: "Club website design and care",
    serviceType: "Web design for sports clubs",
    pricesHeading: "Club website prices",
    sections: [],
    faqs: [
      {
        question: "Do you replace Foireann, Clubforce, ClubZap or Sportlomo?",
        answer:
          "No. We build a club site that works with what the club already uses, and we link to those systems. They carry on doing what they do. Your site is the front door that members, parents and visitors find on Google.",
      },
      {
        question: "How much does a club website cost?",
        answer:
          "A club website is €395 to set up, and a golf club website is €1,250. Every website has care at €49 a month, and clubs can pay it yearly for €588. We're not registered for VAT, so no VAT is added.",
      },
      {
        question: "What does the €49 a month cover?",
        answer:
          "Hosting, domain renewal, security updates, backups and up to 30 minutes of changes a month. It comes with every website, and Levent, our founder, looks after it personally. Care runs month to month, with no minimum term. If you leave, we hand everything over: your domain and content are always in your name.",
      },
      {
        question: "What happens when our committee changes?",
        answer:
          "Nothing breaks. The site doesn't depend on one volunteer, because we look after the hosting, the domain renewal, the security updates and the backups. A new PRO or secretary just sends us the news, results and photos, and we post them as part of your 30 minutes of changes a month.",
      },
      {
        question: "What does the golf club package include?",
        answer:
          "A golf club website is €1,250 to set up. It includes course, visitor and green-fee pages, plus your tee-booking link, such as BRS Golf or another provider.",
      },
      {
        question: "What does being our first club involve?",
        answer:
          "Our first club pays no set-up fee for the €395 club website, in return for being our case study. It's one club only, and the golf club website isn't part of the offer. We'll agree exactly what that involves in your written quote, before any work starts. Care is still €49 a month.",
      },
      {
        question: "Can a sponsor pay for the website?",
        answer:
          "Yes. If a sponsor covers it, we'll add a “Website supported by…” credit.",
      },
    ],
  },
  {
    id: "ai",
    path: "/services/ai",
    metaTitle: "AI Set-up for Teams in Ireland: ChatGPT, Claude, Copilot | RL Labs",
    metaDescription:
      "We set up ChatGPT Business, Claude Team or Microsoft Copilot for your team, write your AI use policy and train everyone in a live online session. €1,950, remote.",
    heading: ["AI set-up for your team,", "done remotely."],
    intro:
      "We set up AI tools for teams all over Ireland. We choose and set up ChatGPT Business or Claude Team (or Microsoft Copilot, if you already have Microsoft 365), connect it to your files and email where that makes sense, write your AI use policy, and train your team in one live 90-minute session online, in the evening.",
    serviceName: "AI set-up and training for teams",
    serviceType: "AI consulting and training",
    pricesHeading: "AI set-up price",
    sections: [
      {
        heading: "What you get",
        paragraphs: [
          "One set price covers the whole job, and it's all done remotely:",
          "Your ChatGPT, Claude or Copilot subscriptions are paid to the provider.",
        ],
        bullets: [
          "ChatGPT Business or Claude Team set up properly for your team, or Microsoft Copilot if you already have Microsoft 365",
          "Connected to your files and email where sensible",
          "Your AI use policy, written with you",
          "One 90-minute live training session online, in the evening, so it doesn't eat into the working day",
        ],
      },
      {
        heading: "Rules that keep your data safe",
        paragraphs: [
          "Every set-up includes a written AI use policy, so your team knows what they can and can't put into AI tools. That supports the EU AI Act's AI literacy requirement. We don't issue certificates, and no training on its own makes a business compliant.",
        ],
      },
    ],
    proof: {
      heading: "Who we've helped",
      slugs: ["your-best-life", "all-about-cork"],
    },
    faqs: [
      {
        question: "How much does AI set-up cost?",
        answer:
          "AI set-up for your team is €1,950. The first 3 clients pay €950, in return for a written testimonial. It's done remotely, and it includes the set-up, your AI use policy and one 90-minute live training session online in the evening. Your ChatGPT, Claude or Copilot subscriptions are paid to the provider. We're not registered for VAT, so no VAT is added.",
      },
      {
        question: "Which AI tool should my team use?",
        answer:
          "We set up ChatGPT Business or Claude Team, or Microsoft Copilot if you already have Microsoft 365. We'll tell you in the free chat which fits how your team works. The right business plan matters more than the brand, because it decides how your data is handled.",
      },
      {
        question: "Can you connect AI to our files and email?",
        answer:
          "Where it makes sense, yes. We connect the tool to your files and email, and we'll tell you in the free chat what's sensible for your set-up and what's better left out.",
      },
      {
        question: "Is it safe to put business information into ChatGPT?",
        answer:
          "It depends on the plan and the settings. Business plans such as ChatGPT Business and Enterprise, Microsoft 365 Copilot with a work account and Claude's Team and Enterprise plans don't use your data to train their models by default. Free and personal accounts may, unless you turn that off. Whatever the plan, don't paste in customer personal data, passwords or confidential figures unless your AI use policy allows it.",
      },
      {
        question: "What does the EU AI Act mean for a small business?",
        answer:
          "If your staff use AI tools at work, the EU AI Act asks you to take steps to support their AI literacy, so they understand the tools well enough to use them safely. This has applied since 2 February 2025, and there's no exemption for small businesses. No certificate is required. A written AI use policy and a training session are a sensible way to show you've taken those steps.",
      },
    ],
  },
];

// The Cork landing page: the same business website offer as
// /services/websites, written for people searching for a web designer in Cork.
// It isn't in SERVICE_PAGES, so servicePage("websites") still finds the
// national page.
export const CORK_PAGE: ServicePage = {
  id: "websites",
  path: "/web-design-cork",
  metaTitle: "Web Design Cork: Business Websites from €995 | RL Labs",
  metaDescription:
    "Web design in Cork from a Cork studio. Fast websites for Cork businesses and clubs: €995 set-up, care €49 a month, a written quote and a free first chat.",
  eyebrow: "Web design in Cork",
  heading: ["Web design in Cork,", "from a Cork studio."],
  intro:
    "Rebel Lion Labs is a web design studio based in Cork. We build websites for Cork businesses, from trades and accountants to engineers and restaurants, and for clubs around the county. A business website is €995 to set up, and care is €49 a month. The first chat is free, by phone or over a coffee in Cork.",
  questionsHeading: "Questions about web design in Cork",
  serviceName: "Web design in Cork",
  serviceType: "Web design",
  pricesHeading: "Website price",
  sections: [
    {
      heading: "Why use a web designer in Cork",
      paragraphs: [
        "You can sit down with us and talk it through, instead of filling in a form for an agency you'll never meet. Levent, our founder, builds your site and looks after it, so you always know who to call.",
        "We know the Cork market, and we set your site up for the way Cork customers search: your town in the page titles, your Google Business Profile set up for your service area, and pages that load fast on a phone.",
      ],
      link: {
        href: "/guides/website-cost-ireland",
        label: "What a website costs in Ireland",
      },
    },
    {
      heading: "Where we work in County Cork",
      paragraphs: [
        "Cork city and all over the county, including Ballincollig, Bishopstown, Douglas, Blarney, Carrigaline, Cobh, Midleton, Youghal, Fermoy, Mallow, Macroom, Kinsale, Bandon, Clonakilty and West Cork.",
        "Outside Cork, we work with businesses all over Ireland over video calls.",
      ],
    },
    {
      heading: "Built to be found when people in Cork search",
      paragraphs: [
        "Most people find a local business on Google Maps or in the local results under it. Nobody can honestly guarantee a ranking, but every website we build gets the local basics right, and reviews from your customers do the rest:",
      ],
      bullets: [
        "Your Google Business Profile set up, with your service area, hours and photos",
        "Your business name, area and contact details the same everywhere they appear",
        "Clear page titles and descriptions that say what you do and where",
        "Structured data, so Google and AI search tools understand your business",
        "Fast loading on phones, and a sitemap so Google finds every page",
      ],
    },
    {
      heading: "Club websites in Cork",
      paragraphs: [
        "We also build websites for GAA, rugby, soccer and golf clubs. A club website is €395 to set up and works with Foireann, Clubforce, ClubZap, Sportlomo and tee booking.",
      ],
      link: { href: "/clubs", label: "Club websites" },
    },
  ],
  proof: {
    heading: "Recent work",
    slugs: ["mike-lynch-electrical", "all-about-cork", "your-best-life"],
  },
  faqs: [
    {
      question: "How much does a website cost in Cork?",
      answer:
        "With us, a business website of up to six pages is €995 to set up, plus care at €49 a month for hosting, domain renewal, security updates, backups and up to 30 minutes of changes a month. Club websites are €395, and golf club websites €1,250. Prices across Ireland vary widely, from a few hundred euro for a template site to several thousand for a large custom build. We're not registered for VAT, so no VAT is added.",
    },
    {
      question: "Are you based in Cork?",
      answer:
        "Yes. Rebel Lion Labs is based in Cork, and our founder, Levent Arslan, meets clients in person around Cork city and county. We work with businesses all over Ireland too, over video calls.",
    },
    {
      question: "How long does it take to build a website?",
      answer:
        "Usually a few weeks. The biggest factor is how quickly we get your wording and photos. You'll get a launch date in your written quote before any work starts.",
    },
    {
      question: "Can you help my business show up on Google Maps in Cork?",
      answer:
        "Yes. We set up your Google Business Profile with your service area, hours, photos and website, and make sure your details match everywhere they appear. Reviews from your customers matter most after that, so we'll show you an easy way to ask for them.",
    },
    {
      question: "Can you redesign my old website?",
      answer:
        "Yes. We rebuild old websites and redirect the old page addresses, so you keep the Google rankings you've built up. We'll look at your current site in the free chat and tell you honestly what makes sense.",
    },
    {
      question: "Do I own my website?",
      answer:
        "Yes. Your domain is registered in your name, and the content and design are yours. Care runs month to month, with no minimum term. If you leave, we hand everything over.",
    },
  ],
};

export function servicePage(id: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.id === id);
}
