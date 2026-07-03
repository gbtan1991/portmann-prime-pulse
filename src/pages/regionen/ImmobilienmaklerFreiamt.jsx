import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_FREIAMT, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-freiamt");

export default function ImmobilienmaklerFreiamt() {
  return <RegionPage region={REGION_FREIAMT} relatedRegions={related} />;
}