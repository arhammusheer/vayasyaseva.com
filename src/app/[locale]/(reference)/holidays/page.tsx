import { notFound } from "next/navigation";
import { HolidayHubPage, holidayHubMetadata } from "@/components/pages/holidays";
import { HOLIDAYS_PATH } from "@/content/registry/identifiers";
import { localeFromSegment, localeParams, localesOf } from "@/lib/i18n";

/** English only, like the other reference pages. */
export const dynamicParams = false;
export const generateStaticParams = localeParams(HOLIDAYS_PATH);
export const metadata = holidayHubMetadata();

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const locale = localeFromSegment((await params).locale);
  if (!locale || !localesOf(HOLIDAYS_PATH).includes(locale)) notFound();
  return <HolidayHubPage />;
}
