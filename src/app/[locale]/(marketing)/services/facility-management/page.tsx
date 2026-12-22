import { ServiceLanding, serviceLandingMetadata } from "@/components/layout/service-landing";
import { getServicePage } from "@/content/service-pages";
import { localeParams } from "@/lib/i18n";

const page = getServicePage("facility-management");

export const dynamicParams = false;
export const generateStaticParams = localeParams("/services/facility-management");
export const metadata = serviceLandingMetadata(page);

export default function FacilityManagementPage() {
  return <ServiceLanding page={page} />;
}
