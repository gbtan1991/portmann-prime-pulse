import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_LENZBURG, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-lenzburg");

export default function ImmobilienmaklerLenzburg() {
  return <RegionPage region={REGION_LENZBURG} relatedRegions={related} />;
}