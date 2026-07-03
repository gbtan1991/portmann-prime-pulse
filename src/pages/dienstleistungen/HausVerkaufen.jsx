import React from "react";
import ServicePage from "@/pages/seo/ServicePage";
import { SERVICE_HAUS_VERKAUFEN, ALL_SERVICES, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_SERVICES.filter(s => s.path !== "/haus-verkaufen");

export default function HausVerkaufen() {
  return <ServicePage service={SERVICE_HAUS_VERKAUFEN} relatedServices={related} relatedRegions={ALL_REGIONS} />;
}