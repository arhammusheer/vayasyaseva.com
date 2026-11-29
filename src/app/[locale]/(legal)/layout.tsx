import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JsonLd, phoneFreeGraphSchema } from "@/lib/structured-data";

/**
 * The privacy notice and terms. Every jobs form links the privacy notice, so
 * job seekers land here: the business header without the phone (the header
 * maps these paths to its business view), and no phone in the graph. Like
 * the jobs layout, it cannot import the phone (eslint.config.mjs).
 */
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <JsonLd data={phoneFreeGraphSchema("reference")} />
      <Header door="reference" />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer door="reference" />
    </div>
  );
}
