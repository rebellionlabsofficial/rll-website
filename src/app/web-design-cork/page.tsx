import ServicePageView from "@/components/ServicePageView";
import { pageMetadata } from "@/lib/metadata";
import { CORK_PAGE } from "@/lib/service-pages";

export const metadata = pageMetadata({
  title: CORK_PAGE.metaTitle,
  absolute: true,
  description: CORK_PAGE.metaDescription,
  path: CORK_PAGE.path,
});

export default function WebDesignCorkPage() {
  return (
    <ServicePageView
      page={CORK_PAGE}
      trail={[["Web design in Cork", CORK_PAGE.path]]}
    />
  );
}
