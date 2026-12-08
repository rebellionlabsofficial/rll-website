import GolfSitePreview from "@/components/GolfSitePreview";
import ServicePageView from "@/components/ServicePageView";
import { pageMetadata } from "@/lib/metadata";
import { servicePage } from "@/lib/service-pages";

const page = servicePage("golf")!;

export const metadata = pageMetadata({
  title: page.metaTitle,
  absolute: true,
  description: page.metaDescription,
  path: page.path,
});

// Golf clubs have their own page, apart from /clubs, because the package and
// the price are different: course, visitor, green-fee and society pages.
export default function GolfClubsPage() {
  return (
    <ServicePageView
      page={page}
      trail={[["Golf club websites", page.path]]}
      visual={<GolfSitePreview />}
    />
  );
}
