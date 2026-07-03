import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_WOHLEN, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-wohlen");

export default function ImmobilienmaklerWohlen() {
  return <RegionPage region={REGION_WOHLEN} relatedRegions={related} />;
}