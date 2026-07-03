import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_MURI, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-muri");

export default function ImmobilienmaklerMuri() {
  return <RegionPage region={REGION_MURI} relatedRegions={related} />;
}