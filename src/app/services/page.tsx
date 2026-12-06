import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import CtaBand from "@/components/CtaBand";
import Eyebrow from "@/components/Eyebrow";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import ProcessSteps from "@/components/ProcessSteps";
import SectionHeading from "@/components/SectionHeading";
import ServicePackages from "@/components/ServicePackages";
import {
  CARE,
  PRICE_NOTE,
  PROJECTS,
  SERVICES,
  VAT_NOTE,
} from "@/lib/constants";
import { euro } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { SERVICE_PAGES, servicePage } from "@/lib/service-pages";
import { breadcrumbs, faqPage, serviceNode } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Prices: Business and Club Websites, and AI Set-up",
  description:
    "Business websites €995, club websites €395 (golf clubs €1,250) and AI set-up for your team €1,950. Care at €49 a month comes with every website.",
  path: "/services",
});

// Example work for each service, split into live projects and ones still to launch.
const MORE_LABEL: Record<string, string> = {
  websites: "More about web design",
  clubs: "More about club websites",
  ai: "More about AI set-up",
};

function proofLine(id: string): string {
  const slugs = SERVICE_PAGES.find((page) => page.id === id)?.proof?.slugs ?? [];
  const projects = slugs.flatMap((slug) =>
    PROJECTS.filter((p) => p.slug === slug),
  );
  const live = projects.filter((p) => p.url).map((p) => p.name);
  const soon = projects.filter((p) => !p.url).map((p) => p.name);
  // Names such as "PADLR." already end with a full stop.
  const end = (text: string) => (text.endsWith(".") ? text : `${text}.`);
  return [
    live.length ? `Examples: ${end(live.join(", "))}` : "",
    soon.length ? `Launching soon: ${end(soon.join(" and "))}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

const QUESTIONS = [
  {
    question: "Are these the final prices?",
    answer:
      "Yes. They're set prices, not “from” prices. If your project is unusual, we write you a quote after our first chat, and that's the price you pay unless you ask for more.",
  },
  {
    question: "Is care really part of every website?",
    answer:
      "Yes. Care is €49 a month and comes with every website: hosting, domain renewal, security updates, backups and up to 30 minutes of changes a month. Clubs can pay it yearly for €588.",
  },
  {
    question: "Do I own my website?",
    answer:
      "Yes. The domain, the content and the site are yours. Care runs month to month, with no minimum term. If you leave, we hand everything over: your domain and content are always in your name.",
  },
  {
    question: "Can I get a grant towards this?",
    answer:
      "Possibly, for AI tools, but not for a custom website. The Trading Online Voucher closed in December 2024. Its replacement is the Grow Digital Voucher from your Local Enterprise Office. It pays 50% of eligible costs, from €500 up to €5,000, towards new off-the-shelf software plus set-up and training. To apply, your business needs 1 to 50 employees, at least six months of trading, tax clearance and a completed LEO Digital for Business project in the last two years. Approval has to come before you buy anything, so talk to your LEO first.",
  },
  {
    question: "Do you work outside Cork?",
    answer:
      "Yes. We're based in Cork and work with businesses and clubs all over Ireland. We're happy to meet in person around Cork, and everything else works well over video calls. AI set-up is done remotely.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs(["Services", "/services"]),
          ...SERVICE_PAGES.map(serviceNode),
          faqPage(QUESTIONS, "/services"),
        ]}
      />

      <section className="relative isolate overflow-clip pb-16 pt-32 sm:pt-36 lg:pt-44">
        <div
          aria-hidden="true"
          className="bg-grid mask-radial absolute inset-0 -z-10"
        />
        <div className="container-page max-w-3xl lg:max-w-page">
          <Eyebrow className="rise">Services and prices</Eyebrow>
          <h1 className="rise rise-d1 display mt-7 max-w-4xl text-[clamp(3rem,7vw,5.5rem)]">
            Clear prices, <span className="accent text-lion">no jargon.</span>
          </h1>
          <p className="rise rise-d2 mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            {PRICE_NOTE} {VAT_NOTE}
          </p>
          <nav
            aria-label="Services"
            className="rise rise-d3 mt-10 flex flex-wrap gap-3"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/60 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/30 hover:bg-white"
              >
                <Icon name={service.icon} className="h-4 w-4 text-lion" />
                {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container-page space-y-5">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="reveal grid gap-10 rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14"
            >
              <div className="lg:col-span-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lion-tint text-lion">
                  <Icon name={service.icon} />
                </span>
                <h2 className="heading mt-7 text-4xl sm:text-5xl">
                  {service.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                  {service.summary}
                </p>
                <h3 className="eyebrow mt-8 text-ink-muted">
                  What&apos;s covered
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 leading-relaxed text-ink-soft"
                    >
                      <Icon
                        name="check"
                        className="mt-1 h-4 w-4 shrink-0 text-lion"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <h3 className="eyebrow text-ink-muted">Prices</h3>
                <div className="mt-5">
                  <ServicePackages id={service.id} />
                </div>
                {proofLine(service.id) && (
                  <p className="mt-8 border-t border-line pt-6 text-sm text-ink-muted">
                    {proofLine(service.id)}{" "}
                    <Link
                      href="/work"
                      className="font-medium text-lion underline-offset-4 hover:underline"
                    >
                      See the work
                    </Link>
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={servicePage(service.id)?.path ?? "/services"}>
                    {MORE_LABEL[service.id]}
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="secondary">
                    {service.ask}
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="care" className="border-t border-line py-24 sm:py-32">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-5">
            <SectionHeading
              eyebrow="Care"
              title={
                <>
                  Comes with every{" "}
                  <span className="accent text-lion">website.</span>
                </>
              }
              lead={`${euro(CARE.price)} a month, and it isn't optional. A website that isn't looked after goes stale, so we look after yours.`}
            />
          </div>
          <div className="reveal reveal-1 lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {CARE.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 leading-relaxed text-ink-soft"
                >
                  <Icon
                    name="check"
                    className="mt-1 h-4 w-4 shrink-0 text-lion"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Clubs can pay yearly: {euro(CARE.yearlyPrice)}.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white/50 py-24 sm:py-32">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              eyebrow="How it works"
              title={
                <>
                  Four steps,{" "}
                  <span className="accent text-lion">no surprises.</span>
                </>
              }
            />
          </div>
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-4">
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  Good to <span className="accent text-lion">know.</span>
                </>
              }
            />
          </div>
          <dl className="reveal reveal-1 divide-y divide-line border-y border-line lg:col-span-8">
            {QUESTIONS.map((item) => (
              <div key={item.question} className="py-6">
                <dt className="text-lg font-semibold tracking-tight text-ink">
                  {item.question}
                </dt>
                <dd className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title="Not sure what you need?"
        lead="That's what the free chat is for. Tell us what you need, and we'll tell you honestly whether a website or AI is the right fix."
      >
        <ButtonLink href="/contact" variant="light" size="lg">
          Book a free chat
        </ButtonLink>
      </CtaBand>
    </>
  );
}
