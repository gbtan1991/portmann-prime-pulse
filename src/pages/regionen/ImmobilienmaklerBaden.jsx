import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_BADEN, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-baden");

export default function ImmobilienmaklerBaden() {
  return <RegionPage region={REGION_BADEN} relatedRegions={related} />;
}