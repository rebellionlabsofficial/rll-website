import { notFound } from "next/navigation";
import ServicePageView from "@/components/ServicePageView";
import { SERVICES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { SERVICE_PAGES, servicePage } from "@/lib/service-pages";

// Only the services with a page under /services exist; anything else is a 404.
// Club websites live at /clubs.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.filter((page) => page.path.startsWith("/services/")).map(
    (page) => ({ id: page.id }),
  );
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const page = servicePage((await params).id);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    absolute: true,
    description: page.metaDescription,
    path: page.path,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const page = servicePage((await params).id);
  const service = SERVICES.find((s) => s.id === page?.id);
  if (!page || !service || !page.path.startsWith("/services/")) notFound();

  return (
    <ServicePageView
      page={page}
      trail={[
        ["Services", "/services"],
        [service.title, page.path],
      ]}
    />
  );
}
