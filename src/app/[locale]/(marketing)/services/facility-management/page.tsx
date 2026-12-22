import { ServiceLanding, serviceLandingMetadata } from "@/components/layout/service-landing";
import { facilityPage } from "@/content/service-pages";
import { localeParams } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = localeParams("/services/facility-management");
export const metadata = serviceLandingMetadata(facilityPage);

export default function FacilityManagementPage() {
  return <ServiceLanding page={facilityPage} />;
}
