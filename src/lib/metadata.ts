import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

// Declared explicitly (not via the opengraph-image file convention) because a
// page that sets its own `openGraph` would otherwise drop the inherited image.
export const SHARE_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Rebel Lion Labs: websites for businesses and clubs, and practical AI.",
};

interface PageMetadataOptions {
  /** Page title; omitted on the home page so the root default title applies. */
  title?: string;
  /** Use the title exactly as given, without the " | Rebel Lion Labs" suffix. */
  absolute?: boolean;
  description: string;
  path: string;
  /** For articles: Open Graph type "article" with these ISO dates. */
  article?: { published: string; modified: string };
}

// Next.js merges metadata shallowly, so a page that sets `openGraph` replaces
// the layout's entirely. Building every page's metadata here keeps the
// canonical URL, Open Graph and Twitter fields complete and page-specific.
export function pageMetadata({
  title,
  absolute = false,
  description,
  path,
  article,
}: PageMetadataOptions): Metadata {
  const fullTitle = title
    ? absolute
      ? title
      : `${title} | ${SITE.name}`
    : SITE.title;

  return {
    ...(title ? { title: absolute ? { absolute: title } : title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_IE",
      images: [SHARE_IMAGE],
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.published,
            modifiedTime: article.modified,
            authors: [`${SITE.url}/about`],
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
