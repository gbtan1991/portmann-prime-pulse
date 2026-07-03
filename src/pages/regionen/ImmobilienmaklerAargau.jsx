import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_AARGAU, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-aargau");

export default function ImmobilienmaklerAargau() {
  return <RegionPage region={REGION_AARGAU} relatedRegions={related} />;
}