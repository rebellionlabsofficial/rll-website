import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import CtaBand from "@/components/CtaBand";
import Eyebrow from "@/components/Eyebrow";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { GUIDES, longDate } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Guides: Website Costs and Club Websites | RL Labs",
  absolute: true,
  description:
    "Plain-English guides from Rebel Lion Labs in Cork: what a website costs in Ireland, and whether your club needs its own website.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Guides", "/guides"])} />

      <section className="relative isolate overflow-clip pb-16 pt-32 sm:pt-36 lg:pt-44">
        <div
          aria-hidden="true"
          className="bg-grid mask-radial absolute inset-0 -z-10"
        />
        <div className="container-page">
          <Eyebrow className="rise">Guides</Eyebrow>
          <h1 className="rise rise-d1 display mt-7 max-w-4xl text-[clamp(3rem,7vw,5.5rem)]">
            Straight answers,{" "}
            <span className="accent text-lion">before you buy.</span>
          </h1>
          <p className="rise rise-d2 mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            What websites really cost, and what clubs should know before they
            pick one. Every figure comes from prices we checked ourselves.
          </p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container-page">
          <ul className="grid gap-5 md:grid-cols-2">
            {GUIDES.map((g) => (
              <li
                key={g.slug}
                className="relative flex flex-col rounded-3xl border border-line bg-white p-7 shadow-card sm:p-8"
              >
                <p className="eyebrow text-ink-muted">
                  Updated{" "}
                  <time dateTime={g.updated}>{longDate(g.updated)}</time>
                </p>
                <h2 className="heading mt-4 text-2xl">
                  <Link
                    href={g.path}
                    className="after:absolute after:inset-0 after:rounded-3xl"
                  >
                    {g.heading.join(" ")}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
                  {g.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-lion">
                  Read the guide
                  <Icon name="arrow-right" className="h-4 w-4" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Tell us what you need."
        lead="The first chat is free, and you'll get a straight answer on whether we can help."
        logo
      >
        <ButtonLink href="/contact" variant="light" size="lg">
          Send an enquiry
        </ButtonLink>
        <ButtonLink href="/services" variant="ghost-dark" size="lg">
          All services and prices
        </ButtonLink>
      </CtaBand>
    </>
  );
}
