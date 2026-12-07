import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import CtaBand from "@/components/CtaBand";
import Eyebrow from "@/components/Eyebrow";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { FOUNDER } from "@/lib/constants";
import { GUIDES, guide as findGuide, longDate } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { articleNode, breadcrumbs, faqPage } from "@/lib/structured-data";

// Only the guides in src/lib/guides.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const guide = findGuide((await params).slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle,
    absolute: true,
    description: guide.metaDescription,
    path: guide.path,
    article: { published: guide.published, modified: guide.updated },
  });
}

export default async function GuidePage({ params }: Props) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs(
            ["Guides", "/guides"],
            [guide.heading.join(" "), guide.path],
          ),
          articleNode(guide),
          faqPage(guide.faqs, guide.path),
        ]}
      />

      <article>
        <header className="relative isolate overflow-clip pb-12 pt-32 sm:pt-36 lg:pt-44">
          <div
            aria-hidden="true"
            className="bg-grid mask-radial absolute inset-0 -z-10"
          />
          <div className="container-page">
            <Eyebrow className="rise">
              <Link href="/guides" className="hover:text-ink">
                Guides
              </Link>
            </Eyebrow>
            <h1 className="rise rise-d1 display mt-7 max-w-4xl text-[clamp(2.5rem,5.5vw,4.5rem)]">
              {guide.heading[0]}{" "}
              <span className="accent text-lion">{guide.heading[1]}</span>
            </h1>
            <p className="rise rise-d2 mt-6 text-sm text-ink-muted">
              By{" "}
              <Link
                href="/about"
                className="font-medium text-ink underline-offset-4 hover:underline"
              >
                {FOUNDER.name}
              </Link>{" "}
              · Updated{" "}
              <time dateTime={guide.updated}>{longDate(guide.updated)}</time>
            </p>
            <p className="rise rise-d2 mt-8 max-w-[680px] text-lg leading-relaxed text-ink sm:text-xl">
              {guide.answer}
            </p>
          </div>
        </header>

        <div className="container-page pb-20 sm:pb-24">
          <div className="max-w-[680px] space-y-14 border-t border-line pt-14">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="heading text-2xl sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-5 text-lg leading-relaxed text-ink-soft">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-3">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Icon
                            name="check"
                            className="mt-1.5 h-4 w-4 shrink-0 text-lion"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.after?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <section>
              <h2 className="heading text-2xl sm:text-3xl">Questions</h2>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {guide.faqs.map((faq) => (
                  <div key={faq.question} className="py-6">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {faq.question}
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-3">
              <ButtonLink href={guide.next.href} variant="secondary" size="lg">
                {guide.next.label}
              </ButtonLink>
              <ButtonLink href="/guides" variant="secondary" size="lg">
                All guides
              </ButtonLink>
            </div>
          </div>
        </div>
      </article>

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
