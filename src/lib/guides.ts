// Guides: long-form answers to the questions people search before they buy a
// website. Each guide's Q&As feed both the visible page and the FAQPage
// structured data.
//
// Every figure about other providers comes from our own price research
// (checked December 2026), not from memory. Competitor agencies are not named;
// platforms with published prices are. Our own prices come from constants.ts,
// so they can't drift from the rest of the site.

import { CARE, SERVICES } from "@/lib/constants";
import { euro } from "@/lib/format";
import type { Faq } from "@/lib/service-pages";

function packagePrice(serviceId: string, name: string): string {
  const service = SERVICES.find((s) => s.id === serviceId);
  const pkg = service?.packages.find((p) => p.name === name);
  if (!pkg) throw new Error(`No package "${name}" in "${serviceId}"`);
  return euro(pkg.price);
}

const BUSINESS = packagePrice("websites", "Business website");
const CLUB = packagePrice("clubs", "Club website");
const GOLF = packagePrice("golf", "Golf club website");
const CARE_MONTH = euro(CARE.price);
const CARE_YEAR = euro(CARE.yearlyPrice);

export interface GuideSection {
  heading: string;
  /** Shown before the bullets. */
  paragraphs: readonly string[];
  bullets?: readonly string[];
  /** Shown after the bullets. */
  after?: readonly string[];
}

export interface Guide {
  slug: string;
  path: string;
  /** Full <title>, keyword first. */
  metaTitle: string;
  metaDescription: string;
  /** Article headline, used in the structured data and on the index. */
  headline: string;
  /** H1, split so the end can be set in the accent style. */
  heading: [string, string];
  /** One or two sentences for the guides index. */
  summary: string;
  /** The answer, first: shown straight under the headline. */
  answer: string;
  /** ISO dates. Change `updated` whenever the content changes. */
  published: string;
  updated: string;
  sections: readonly GuideSection[];
  faqs: readonly Faq[];
  /** Where the reader goes next. */
  next: { href: string; label: string };
}

export const GUIDES: readonly Guide[] = [
  {
    slug: "website-cost-ireland",
    path: "/guides/website-cost-ireland",
    metaTitle: "How Much Does a Website Cost in Ireland? (2027) | RL Labs",
    metaDescription:
      "What a small business website costs in Ireland: DIY builders, freelancers and agencies compared, the running costs people forget, VAT, and what we charge.",
    headline: "How much does a website cost in Ireland? (2027)",
    heading: ["How much does a website cost", "in Ireland?"],
    summary:
      "DIY builders, freelancers and agencies compared, the running costs people forget, and what to check before you sign.",
    answer: `A small business website in Ireland usually costs from a few hundred euro to about €3,500 to build, with most quotes around €1,000, plus roughly €15 to €60 a month to keep it hosted, secure and up to date. A do-it-yourself website builder costs about €100 to €400 a year in cash, but you do the work. We charge ${BUSINESS} to set up a business website of up to six pages, plus ${CARE_MONTH} a month for care.`,
    published: "2026-12-07",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Where these figures come from",
        paragraphs: [
          "In December 2026 we checked the published prices of Irish freelancers and small agencies, the main website builders and several .ie domain registrars. Prices change, and many quotes depend on the job, so treat these as a guide rather than a quote.",
        ],
      },
      {
        heading: "What drives the price",
        paragraphs: [
          "Two websites can look alike and cost very different amounts. These are the things that move the price most:",
        ],
        bullets: [
          "How many pages you need. A one-page site is the cheapest, and each extra page adds work.",
          "Who writes the wording and finds the photos. If you supply them, the job is quicker.",
          "Features such as bookings, payments or an online shop. In our checks, sites with a shop or bookings with payments started at about €1,500.",
          "Who looks after the site once it's live, and what that costs each month.",
          "Whether VAT is included in the price.",
        ],
      },
      {
        heading: "Doing it yourself, a freelancer or an agency",
        paragraphs: [
          "Website builder. Squarespace's Basic plan is €12 a month billed annually, WordPress.com's Personal plan is €4 a month billed yearly (before tax), and the AI builder Lovable's Pro plan is €25 a month. With a domain, the cash cost is about €100 to €400 a year. The real cost is your time: you write it, build it, keep it up to date and keep it secure.",
          "Freelancer. Solo web designers in Ireland mostly charged €500 to €800 for a small site, and the cheapest offers started at about €200 for a single page.",
          "Small agency. Small agencies mostly charged about €1,200 to €3,500 plus VAT for a small business site. At the top end, agency prices started at about €6,000 plus VAT.",
          "Across the prices we found, the middle figure for a small multi-page site was about €1,000.",
        ],
      },
      {
        heading: "The running costs people forget",
        paragraphs: [
          "The build is a one-off. These costs keep coming, and they're where websites usually go wrong:",
        ],
        after: [
          "A site nobody updates gets riskier over time. Patchstack, a WordPress security company, counted 11,334 new WordPress vulnerabilities in 2025, 91% of them in plugins. And platforms change: Google switched off its free Business Profile websites on 5 March 2024, so every business using one had to move.",
        ],
        bullets: [
          "Domain renewal. Registrars and builders often sell a .ie domain cheaply for the first year (from about €3.50 to €15 in our checks), then renew it at about €23 to €47 a year. If nobody renews it, someone else can buy it.",
          "Hosting. On its own, hosting renewed at about €99 to €180 a year.",
          "Care plans. Irish care plans covering hosting, updates and backups had a middle price of about €30 a month, and most were between €15 and €60.",
          "Your time, every time something needs changing.",
        ],
      },
      {
        heading: "Check whether the price includes VAT",
        paragraphs: [
          "The standard VAT rate in Ireland is 23%. Some quotes say “plus VAT” and many don't say either way, so ask. A €1,000 plus VAT quote costs €1,230.",
          "We're not registered for VAT, so no VAT is added to our prices.",
        ],
      },
      {
        heading: "What we charge",
        paragraphs: [
          "Our prices are set, and anything unusual gets a written quote before any work starts.",
        ],
        after: [
          `Care is ${CARE_MONTH} a month and comes with every website. It covers hosting, domain renewal, security updates, backups and up to 30 minutes of changes a month. It runs month to month, with no minimum term, and your domain is always registered in your name.`,
        ],
        bullets: [
          `Business website: ${BUSINESS} to set up, up to six pages`,
          `Club website (GAA, rugby, soccer and similar clubs): ${CLUB} to set up`,
          `Golf club website: ${GOLF} to set up, the same as a business website, with course, visitor, green-fee and society pages`,
          `Care: ${CARE_MONTH} a month (clubs can pay ${CARE_YEAR} a year)`,
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a one-page website cost in Ireland?",
        answer:
          "In our December 2026 checks, one-page sites from Irish freelancers started at about €200 to €500. Check what happens after launch: who renews the domain, who hosts it and what changes cost.",
      },
      {
        question: "How much does it cost to run a website each year?",
        answer:
          "Doing it yourself on a website builder costs about €100 to €400 a year, including the domain. With a care plan from a web designer, expect about €15 to €60 a month, or roughly €180 to €720 a year, depending on how many changes are included.",
      },
      {
        question: "Is a website builder like Squarespace cheaper than a web designer?",
        answer:
          "In cash, yes. The euro-priced builder plans we checked cost €4 to €25 a month. But you write, build, update and secure the site yourself, and the free domain usually lasts for the first year only.",
      },
      {
        question: "Do web design prices in Ireland include VAT?",
        answer:
          "Not always. Some quotes add VAT at 23%, and many don't say, so ask before you compare. We're not registered for VAT, so our prices are the full price.",
      },
      {
        question: "How much does a website cost with Rebel Lion Labs?",
        answer: `A business website of up to six pages is ${BUSINESS} to set up, a club website is ${CLUB}, and a golf club website, with course, visitor, green-fee and society pages, is ${GOLF}. Care is ${CARE_MONTH} a month and comes with every website. No VAT is added.`,
      },
    ],
    next: { href: "/services/websites", label: "Our business websites" },
  },
  {
    slug: "club-website",
    path: "/guides/club-website",
    metaTitle: "Does Your Club Need a Website? GAA, Rugby, Soccer | RL Labs",
    metaDescription:
      "What a club website is for, what Foireann, Clubforce, ClubZap, Sportlomo and Club & County already do, what goes wrong, and your options with prices.",
    headline:
      "Does your club need its own website? Foireann, Club & County and your own site",
    heading: ["Does your club need", "its own website?"],
    summary:
      "What a club site is for, what your club systems already do, what goes wrong when a volunteer moves on, and the options compared.",
    answer:
      "Most clubs need one place on the web that they control: a site that comes up when someone searches for the club, with how to join, who to contact, links to fixtures and registration, and the sponsors. Systems such as Foireann, Clubforce, ClubZap and Sportlomo handle registrations, payments and fixtures, so the website is a separate decision. You can use a platform's template, build it yourself or pay someone to look after it.",
    published: "2026-12-07",
    updated: "2026-12-08",
    sections: [
      {
        heading: "What a club website is for",
        paragraphs: [
          "Your website is the club's front door on Google. It's often the first thing new families looking for an underage team, players moving to the area, visiting teams and sponsors see of your club.",
          "For them, a good club site answers a few questions quickly, on a phone:",
        ],
        bullets: [
          "How do I join, and who do I contact?",
          "Where and when do teams train and play?",
          "Where are the fixtures, results, registration, lotto and shop?",
          "Who sponsors the club?",
          "Is the club active? Old news and last season's officers suggest it isn't.",
        ],
      },
      {
        heading: "What your club systems already do",
        paragraphs: [
          "Most clubs already use at least one system. A club website links to these. It doesn't replace them.",
        ],
        bullets: [
          "Foireann, the official GAA, LGFA and Camogie system, handles membership, registration and team admin. It's free, apart from card payment charges. It isn't a public club website.",
          "Clubforce handles membership and fundraising, and its plans (€25 to €35 a month, billed annually) include a website builder.",
          "ClubZap handles draws, membership and payments, and offers a club website on one of its tiers.",
          "Sportlomo gives IRFU clubs membership for free. A club website from Sportlomo is an extra charge.",
          "Club & County is the GAA's preferred website provider. A club site has no set-up fee and costs €45 a month or €540 a year, including VAT, and its fixtures come in automatically from the GAA's own system.",
        ],
      },
      {
        heading: "What goes wrong with club websites",
        paragraphs: [
          "When we checked all 152 clubs in the Cork GAA club directory in December 2026, 38 had no working website. Some web addresses listed for clubs now show gambling or spam content, which is what typically happens when a domain lapses and someone else buys it.",
          "It's rarely anyone's fault. It's what happens when a site depends on one volunteer:",
        ],
        bullets: [
          "The domain is registered in one person's name, and nobody else can renew it.",
          "The person who built the site moves on, and nobody has the password or knows where it's hosted.",
          "The domain or builder was cheap in year one, and the renewal is missed.",
          "Nobody updates the site, so browsers start showing security warnings.",
        ],
      },
      {
        heading: "Your options, compared",
        paragraphs: [
          "Platform template. For GAA clubs, Club & County costs €45 a month with no set-up fee, and fixtures update automatically. You get a template design, and someone in the club still has to post the news.",
          "Do it yourself. A website builder costs about €100 to €400 a year in cash. It works well while the volunteer who runs it is there. Agree who holds the domain and the logins before you start.",
          `A looked-after site, like ours. A club website is ${CLUB} to set up, and care is ${CARE_MONTH} a month or ${CARE_YEAR} a year. We design it around your club, give your sponsors a proper page, link to the systems you already use and post the news you send us, as part of 30 minutes of changes a month. The domain is registered in the club's name. It doesn't pull fixtures in automatically: it links to wherever your club keeps them.`,
          `Over three years, Club & County costs €1,620. Ours costs ${euro(SERVICES.find((s) => s.id === "clubs")!.price + 3 * CARE.yearlyPrice)} for a club website paid yearly. The difference is the design, the sponsors page and having someone who posts your news and keeps the site going when the committee changes.`,
        ],
      },
      {
        heading: "Getting a sponsor to pay for it",
        paragraphs: [
          `Some GAA clubs already sell sponsors a logo on the club website, usually alongside other perks, for about €200 to €1,000 a year. One sponsor at €500 a year pays for most of a year's care at ${CARE_YEAR}. If a sponsor covers your website, we add a “Website supported by…” credit.`,
        ],
      },
      {
        heading: "Getting it through committee",
        paragraphs: [
          "Many clubs set their budget for the year ahead before it starts, and the treasurer can't commit the club to spending that hasn't been approved. In the club financial policies we read, smaller amounts could be approved by the officers or the executive, while bigger contracts went to the full committee with written quotes, and a contract over several years counted at its full value. Check your own club's policy before you ask.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Foireann a club website?",
        answer:
          "No. Foireann is the official GAA, LGFA and Camogie system for membership, registration and team admin. A club website links to it, so new members can find it and sign up.",
      },
      {
        question: "How much does a GAA club website cost?",
        answer: `Club & County, the GAA's preferred provider, costs €45 a month or €540 a year including VAT, with no set-up fee. A do-it-yourself builder costs about €100 to €400 a year in cash. Our club websites are ${CLUB} to set up and ${CARE_MONTH} a month for care.`,
      },
      {
        question: "Who should own our club's domain?",
        answer:
          "The club. Register the domain in the club's name, keep the login details with the club officers and hand them over when officers change. That way the site never depends on one person.",
      },
      {
        question: "What happens to our website when the volunteer who runs it leaves?",
        answer:
          "If the domain and logins are in their name, the club can lose access, and a missed renewal can let someone else buy the address. Agree who owns them now, or use someone who looks after the site for the club.",
      },
      {
        question: "Can a sponsor pay for our club website?",
        answer:
          "Yes. Some clubs already sell sponsors a logo on the club website for about €200 to €1,000 a year. If a sponsor covers our care fee, we add a “Website supported by…” credit to the site.",
      },
    ],
    next: { href: "/clubs", label: "Our club websites" },
  },
];

export function guide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/** "7 December 2026" */
export function longDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-IE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
