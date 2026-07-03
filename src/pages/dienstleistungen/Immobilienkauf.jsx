import React from "react";
import ServicePage from "@/pages/seo/ServicePage";
import { SERVICE_IMMOBILIENKAUF, ALL_SERVICES, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_SERVICES.filter(s => s.path !== "/immobilienkauf");

export default function Immobilienkauf() {
  return <ServicePage service={SERVICE_IMMOBILIENKAUF} relatedServices={related} relatedRegions={ALL_REGIONS} />;
}