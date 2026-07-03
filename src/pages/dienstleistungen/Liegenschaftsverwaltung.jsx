import React from "react";
import ServicePage from "@/pages/seo/ServicePage";
import { SERVICE_VERWALTUNG, ALL_SERVICES, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_SERVICES.filter(s => s.path !== "/liegenschaftsverwaltung");

export default function Liegenschaftsverwaltung() {
  return <ServicePage service={SERVICE_VERWALTUNG} relatedServices={related} relatedRegions={ALL_REGIONS} />;
}