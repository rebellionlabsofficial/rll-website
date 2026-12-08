import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import CtaBand from "@/components/CtaBand";
import Eyebrow from "@/components/Eyebrow";
import Faqs from "@/components/Faqs";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import ProcessSteps from "@/components/ProcessSteps";
import SectionHeading from "@/components/SectionHeading";
import ServicePackages from "@/components/ServicePackages";
import { CARE, PRICE_NOTE, SERVICES, VAT_NOTE } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { servicePage } from "@/lib/service-pages";
import { breadcrumbs, faqPage, serviceNode } from "@/lib/structured-data";

const page = servicePage("clubs")!;
const service = SERVICES.find((s) => s.id === "clubs")!;

export const metadata = pageMetadata({
  title: page.metaTitle,
  absolute: true,
  description: page.metaDescription,
  path: page.path,
});

const POINTS = [
  "Our first club pays no set-up fee, in return for being our case study",
  "Works with the systems your club already uses",
  "Sponsors page, fixtures links and club news, built for phones",
];

const GLANCE = [
  { label: "Club website", price: "€395", unit: "set-up" },
  { label: "Care, every site", price: "€49", unit: "a month" },
];

const SYSTEMS = [
  "Foireann",
  "Clubforce",
  "ClubZap",
  "Sportlomo",
];

const PROBLEMS = [
  {
    title: "Domains lapse",
    description:
      "Nobody remembers to renew it, and then someone else can buy it.",
  },
  {
    title: "The volunteer moves on",
    description:
      "The person who built the site leaves, and nobody else has the password or knows where it's hosted.",
  },
  {
    title: "Security warnings",
    description:
      "An old site that never gets updated is the one that gets flagged by browsers.",
  },
  {
    title: "Out-of-date news",
    description:
      "Last season's fixtures and old officers' names make a club look inactive to sponsors and new families.",
  },
];

const FEATURES = [
  {
    icon: "award",
    title: "A sponsors page",
    description:
      "Give the people who back your club a proper place on the site.",
  },
  {
    icon: "calendar-check",
    title: "Fixtures and results links",
    description:
      "Links to wherever your club already keeps them, so there's one place to look.",
  },
  {
    icon: "messages",
    title: "We post your news",
    description:
      "Send us your news, results and photos and we post them for you, as part of your 30 minutes of changes a month.",
  },
  {
    icon: "smartphone",
    title: "Mobile first",
    description:
      "Most members and parents will read it on their phone, so we design for that first.",
  },
] as const;

export default function ClubsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs(["Clubs", page.path]),
          serviceNode(page),
          faqPage(page.faqs, page.path),
        ]}
      />

      <section className="relative isolate overflow-clip pb-16 pt-32 sm:pt-36 lg:pt-44">
        <div
          aria-hidden="true"
          className="bg-grid mask-radial absolute inset-0 -z-10"
        />
        <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow className="rise">Club websites</Eyebrow>
            <h1 className="rise rise-d1 display mt-7 max-w-4xl text-[clamp(2.75rem,6vw,5rem)]">
              {page.heading[0]}{" "}
              <span className="accent text-lion">{page.heading[1]}</span>
            </h1>
            <p className="rise rise-d2 mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              {page.intro}
            </p>
            <ul className="rise rise-d2 mt-8 space-y-3">
              {POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-[15px] text-ink-soft"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lion-tint text-lion">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="rise rise-d3 mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact?topic=clubs" size="lg">
                {service.ask}
              </ButtonLink>
              <ButtonLink href="#prices" variant="secondary" size="lg">
                See the prices
              </ButtonLink>
            </div>
          </div>
          <aside
            aria-label="Club website prices at a glance"
            className="rise rise-d3 rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-10 lg:col-span-5"
          >
            <p className="eyebrow text-ink-muted">At a glance</p>
            <dl className="mt-6 divide-y divide-line">
              {GLANCE.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <dt className="text-ink-soft">{row.label}</dt>
                  <dd className="text-right font-semibold text-ink">
                    <span className="text-lion">{row.price}</span>{" "}
                    <span className="text-sm font-normal text-ink-muted">
                      {row.unit}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted">
              Care covers hosting, domain renewal, security updates, backups and
              up to 30 minutes of changes a month. No VAT is added.
            </p>
            <p className="mt-6 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
              Golf club? Golf clubs are priced like businesses, at €995, with
              course, visitor, green-fee and society pages.{" "}
              <Link
                href="/golf-clubs"
                className="font-medium text-lion underline-offset-4 hover:underline"
              >
                See golf club websites
              </Link>
            </p>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-white/50 py-20 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-5">
            <SectionHeading
              eyebrow="What your club already uses"
              title={
                <>
                  We work with it,{" "}
                  <span className="accent text-lion">not against it.</span>
                </>
              }
            />
          </div>
          <div className="reveal reveal-1 space-y-5 text-lg leading-relaxed text-ink-soft lg:col-span-7">
            <p>
              Your club probably already has systems for membership, fixtures
              and bookings. We build a club site that works with them. We link
              to them. We don&apos;t replace them.
            </p>
            <ul className="space-y-3">
              {SYSTEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon
                    name="check"
                    className="mt-1.5 h-4 w-4 shrink-0 text-lion"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p>
              <ButtonLink href="/guides/club-website" variant="secondary">
                Does your club need its own website?
              </ButtonLink>
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              eyebrow="The real problem"
              title={
                <>
                  Building a site is easy.{" "}
                  <span className="accent text-lion">Keeping it alive</span> is
                  the hard part.
                </>
              }
              lead="Most club websites don't fail on day one. They fail a few years later, when the person who looked after them has moved on."
            />
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {PROBLEMS.map((item, index) => (
              <li
                key={item.title}
                className={`reveal ${index % 2 ? "reveal-1" : ""} rounded-2xl border border-line bg-white p-6`}
              >
                <h3 className="font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
          <div className="reveal mt-10 max-w-3xl rounded-3xl bg-ink p-8 text-white sm:p-10">
            <h3 className="heading text-3xl sm:text-4xl">
              €{CARE.price} a month covers all of it.
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              Hosting, domain renewal, security updates, backups and up to 30
              minutes of changes a month. Levent, our founder, looks after it
              personally, so it doesn&apos;t depend on one volunteer. Clubs can
              pay yearly: €{CARE.yearlyPrice}.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white/50 py-20 sm:py-24">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              eyebrow="What your club gets"
              title={
                <>
                  Simple, and{" "}
                  <span className="accent text-lion">easy to run.</span>
                </>
              }
            />
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {FEATURES.map((item, index) => (
              <li
                key={item.title}
                className={`reveal ${index % 2 ? "reveal-1" : ""} flex gap-4 rounded-2xl border border-line bg-white p-6`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lion-tint text-lion">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-5">
            <SectionHeading
              eyebrow="Sponsors"
              title={
                <>
                  Ask a sponsor{" "}
                  <span className="accent text-lion">to cover it.</span>
                </>
              }
            />
          </div>
          <div className="reveal reveal-1 space-y-5 text-lg leading-relaxed text-ink-soft lg:col-span-7">
            <p>
              The website doesn&apos;t have to come out of club funds. If a
              sponsor agrees to cover it, we&apos;ll add a &ldquo;Website
              supported by&hellip;&rdquo; credit for them on the site.
            </p>
          </div>
        </div>
      </section>

      <section
        id="prices"
        className="scroll-mt-24 border-t border-line bg-canvas-deep py-20 sm:py-24"
      >
        <div className="container-page">
          <div className="grid gap-10 rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="lg:col-span-5">
              <h2 className="heading text-3xl sm:text-4xl">
                {page.pricesHeading}
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">
                {PRICE_NOTE} {VAT_NOTE}
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ServicePackages id="clubs" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading eyebrow="How it works" title="How we work" />
          </div>
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white/50 py-24 sm:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-4">
            <SectionHeading
              eyebrow="Questions"
              title="Questions about club websites"
            />
          </div>
          <div className="reveal reveal-1 lg:col-span-8">
            <Faqs faqs={page.faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Talk to us before your next committee meeting."
        lead="The first chat is free, and you'll get a straight answer on whether we can help. Not sure what needs fixing? Ask for a free check of your club's current website."
        logo
      >
        <ButtonLink href="/contact?topic=clubs" variant="light" size="lg">
          Send an enquiry
        </ButtonLink>
        <ButtonLink href="/services" variant="ghost-dark" size="lg">
          All services and prices
        </ButtonLink>
      </CtaBand>
    </>
  );
}
