import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_AARAU, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilienmakler-aarau");

export default function ImmobilienmaklerAarau() {
  return <RegionPage region={REGION_AARAU} relatedRegions={related} />;
}