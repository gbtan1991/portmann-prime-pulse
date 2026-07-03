import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_BREMGARTEN, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-bremgarten");

export default function ImmobilienmaklerBremgarten() {
  return <RegionPage region={REGION_BREMGARTEN} relatedRegions={related} />;
}