import { notFound } from "next/navigation";
import { CtcPage, topicMetadata } from "@/components/pages/topics";
import { ctcTopic } from "@/content/topics/ctc";
import { localeFromSegment, localeParams, localesOf } from "@/lib/i18n";

/** What one worker costs: English only, like the other reference pages. */
export const dynamicParams = false;
export const generateStaticParams = localeParams(ctcTopic.path);
export const metadata = topicMetadata(ctcTopic);

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const locale = localeFromSegment((await params).locale);
  if (!locale || !localesOf(ctcTopic.path).includes(locale)) notFound();
  return <CtcPage />;
}
