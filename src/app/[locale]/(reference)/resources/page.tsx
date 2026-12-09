import { notFound } from "next/navigation";
import { ResourcesPage, resourcesMetadata } from "@/components/pages/resources";
import { RESOURCES_PATH } from "@/content/registry/identifiers";
import { localeFromSegment, localeParams, localesOf } from "@/lib/i18n";

/** English only, like the other reference pages. */
export const dynamicParams = false;
export const generateStaticParams = localeParams(RESOURCES_PATH);
export const metadata = resourcesMetadata();

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const locale = localeFromSegment((await params).locale);
  if (!locale || !localesOf(RESOURCES_PATH).includes(locale)) notFound();
  return <ResourcesPage />;
}
