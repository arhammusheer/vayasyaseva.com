import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { businessPhone, businessPhoneHref } from "@/content/business-contact";
import { businessGraphSchema } from "@/lib/business-graph";
import { JsonLd } from "@/lib/structured-data";
import { localeOfParams } from "@/lib/i18n";

/** The business phone: location pages are buyer landing pages (owner decision, 29 Nov 2026). */
const phone = { display: businessPhone.display, href: businessPhoneHref };

/**
 * Location pages (/locations): the buyer landing pages for each market and
 * estate. The business header with the phone, and the site graph with
 * telephone, so the name, address and phone match the Google Business
 * Profile. Request manpower stays the main way in.
 */
export default async function LocationsLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = localeOfParams(await params);
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <JsonLd data={businessGraphSchema()} />
      <Header door="business" phone={phone} />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer door="business" locale={locale} phone={phone} />
    </div>
  );
}
