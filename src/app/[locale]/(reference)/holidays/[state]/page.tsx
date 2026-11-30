import { notFound } from "next/navigation";
import { HolidayStatePage, holidayStateMetadata } from "@/components/pages/holidays";
import { builtLocales } from "@/content/registry";
import { HOLIDAY_STATE_SLUGS, holidayStatePath, type HolidayStateSlug } from "@/content/registry/identifiers";
import { locales } from "@/lib/i18n";

export const dynamicParams = false;

/** One page per jurisdiction and language the registry builds (English only). */
export function generateStaticParams() {
  return HOLIDAY_STATE_SLUGS.flatMap((state) => builtLocales(holidayStatePath(state)).map((l) => ({ locale: locales[l].segment, state })));
}

const isBuilt = (state: string): state is HolidayStateSlug =>
  (HOLIDAY_STATE_SLUGS as readonly string[]).includes(state) && builtLocales(holidayStatePath(state as HolidayStateSlug)).length > 0;

type Props = { params: Promise<{ locale: string; state: string }> };

export async function generateMetadata({ params }: Props) {
  const { state } = await params;
  if (!isBuilt(state)) notFound();
  return holidayStateMetadata(state);
}

export default async function HolidayStateRoute({ params }: Props) {
  const { state } = await params;
  if (!isBuilt(state)) notFound();
  return <HolidayStatePage slug={state} />;
}
