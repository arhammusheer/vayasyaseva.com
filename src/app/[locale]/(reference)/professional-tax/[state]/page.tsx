import { notFound } from "next/navigation";
import { PtStatePage, ptStateMetadata } from "@/components/pages/pt-state";
import { builtLocales } from "@/content/registry";
import { PT_STATE_SLUGS, ptStatePath, type PtStateSlug } from "@/content/registry/identifiers";
import { locales } from "@/lib/i18n";

/** Karnataka has its own route folder beside this one, which Next.js matches first. */
export const dynamicParams = false;

/** One page per state and language the registry builds (English only). */
export function generateStaticParams() {
  return PT_STATE_SLUGS.flatMap((state) => builtLocales(ptStatePath(state)).map((l) => ({ locale: locales[l].segment, state })));
}

const isBuilt = (state: string): state is PtStateSlug =>
  (PT_STATE_SLUGS as readonly string[]).includes(state) && builtLocales(ptStatePath(state as PtStateSlug)).length > 0;

type Props = { params: Promise<{ locale: string; state: string }> };

export async function generateMetadata({ params }: Props) {
  const { state } = await params;
  if (!isBuilt(state)) notFound();
  return ptStateMetadata(state);
}

export default async function ProfessionalTaxStatePage({ params }: Props) {
  const { state } = await params;
  if (!isBuilt(state)) notFound();
  return <PtStatePage slug={state} />;
}
