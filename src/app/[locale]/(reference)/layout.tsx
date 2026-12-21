import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { businessPhone, businessPhoneHref } from "@/content/business-contact";
import { businessGraphSchema } from "@/lib/business-graph";
import { JsonLd } from "@/lib/structured-data";

/** The business phone: employers and compliance staff read these pages (owner decision, 29 Nov 2026). */
const phone = { display: businessPhone.display, href: businessPhoneHref };

/**
 * Reference pages: minimum wages, the statutory topics and guides. Most
 * readers are employers, HR and compliance staff, so they get the business
 * phone in the header and the site graph with telephone. The reference
 * header keeps Minimum wages and both doors.
 */
export default function ReferenceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <JsonLd data={businessGraphSchema()} />
      <Header door="reference" phone={phone} />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer door="reference" phone={phone} />
    </div>
  );
}
