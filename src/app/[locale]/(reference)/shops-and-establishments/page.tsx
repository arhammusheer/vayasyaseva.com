import { notFound } from "next/navigation";
import { SeHubPage, seHubMetadata } from "@/components/pages/shops-and-establishments";
import { SE_PATH } from "@/content/registry/identifiers";
import { localeFromSegment, localeParams, localesOf } from "@/lib/i18n";

/** English only, like the other reference pages. */
export const dynamicParams = false;
export const generateStaticParams = localeParams(SE_PATH);
export const metadata = seHubMetadata();

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const locale = localeFromSegment((await params).locale);
  if (!locale || !localesOf(SE_PATH).includes(locale)) notFound();
  return <SeHubPage />;
}
