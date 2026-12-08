import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

// Built once into a static file for the static export.
export const dynamic = "force-static";

// Search engines only trust lastModified if it changes when the content does,
// so these are fixed dates rather than the build time. Update a page's date
// when you change what it says.
const PAGES: {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  {
    path: "",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    path: "/services",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/services/websites",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/services/ai",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/web-design-cork",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/clubs",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/golf-clubs",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/work",
    lastModified: "2026-12-06",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/work/padlr",
    lastModified: "2026-12-06",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/guides",
    lastModified: "2026-12-07",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/guides/website-cost-ireland",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/guides/club-website",
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/about",
    lastModified: "2026-12-08",
    changeFrequency: "yearly",
    priority: 0.7,
  },
  {
    path: "/contact",
    lastModified: "2026-12-08",
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    path: "/privacy",
    lastModified: "2026-11-23",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, ...page }) => ({
    url: `${SITE.url}${path}`,
    ...page,
  }));
}
