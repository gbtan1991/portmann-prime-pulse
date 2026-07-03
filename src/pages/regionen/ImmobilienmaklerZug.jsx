import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_ZUG, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-zug");

export default function ImmobilienmaklerZug() {
  return <RegionPage region={REGION_ZUG} relatedRegions={related} />;
}