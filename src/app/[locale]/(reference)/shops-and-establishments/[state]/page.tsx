import { notFound } from "next/navigation";
import { SeStatePage, seStateMetadata } from "@/components/pages/se-state";
import { builtLocales } from "@/content/registry";
import { SE_STATE_SLUGS, seStatePath, type SeStateSlug } from "@/content/registry/identifiers";
import { locales } from "@/lib/i18n";

export const dynamicParams = false;

/** One page per state and language the registry builds (English only). */
export function generateStaticParams() {
  return SE_STATE_SLUGS.flatMap((state) => builtLocales(seStatePath(state)).map((l) => ({ locale: locales[l].segment, state })));
}

const isBuilt = (state: string): state is SeStateSlug =>
  (SE_STATE_SLUGS as readonly string[]).includes(state) && builtLocales(seStatePath(state as SeStateSlug)).length > 0;

type Props = { params: Promise<{ locale: string; state: string }> };

export async function generateMetadata({ params }: Props) {
  const { state } = await params;
  if (!isBuilt(state)) notFound();
  return seStateMetadata(state);
}

export default async function ShopsAndEstablishmentsStatePage({ params }: Props) {
  const { state } = await params;
  if (!isBuilt(state)) notFound();
  return <SeStatePage slug={state} />;
}
