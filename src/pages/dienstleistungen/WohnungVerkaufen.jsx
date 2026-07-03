import React from "react";
import ServicePage from "@/pages/seo/ServicePage";
import { SERVICE_WOHNUNG_VERKAUFEN, ALL_SERVICES, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_SERVICES.filter(s => s.path !== "/wohnung-verkaufen");

export default function WohnungVerkaufen() {
  return <ServicePage service={SERVICE_WOHNUNG_VERKAUFEN} relatedServices={related} relatedRegions={ALL_REGIONS} />;
}