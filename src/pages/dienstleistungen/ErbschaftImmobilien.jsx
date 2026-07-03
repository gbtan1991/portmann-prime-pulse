import React from "react";
import ServicePage from "@/pages/seo/ServicePage";
import { SERVICE_ERBSCHAFT, ALL_SERVICES, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_SERVICES.filter(s => s.path !== "/erbschaft-immobilien");

export default function ErbschaftImmobilien() {
  return <ServicePage service={SERVICE_ERBSCHAFT} relatedServices={related} relatedRegions={ALL_REGIONS} />;
}