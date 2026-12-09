import { LocationsIndex } from "@/components/pages/location";
import { pageMetadata } from "@/lib/metadata";
import { localeParams } from "@/lib/i18n";
import { LOCATIONS_PATH } from "@/content/registry/identifiers";

export const dynamicParams = false;
export const generateStaticParams = localeParams(LOCATIONS_PATH);

export const metadata = pageMetadata({
  title: "Locations: Where We Supply Contract Labour",
  description: "Where Vayasya Seva supplies supervised contract labour: Bengaluru, Delhi NCR, Hyderabad, Jalandhar and Kapurthala, Uttarakhand and Visakhapatnam.",
  alternates: { canonical: LOCATIONS_PATH },
});

export default function LocationsPage() {
  return <LocationsIndex />;
}
