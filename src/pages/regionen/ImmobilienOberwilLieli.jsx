import React from "react";
import RegionPage from "@/pages/seo/RegionPage";
import { REGION_OBERWIL, ALL_REGIONS } from "@/lib/seoData";

const related = ALL_REGIONS.filter(r => r.path !== "/immobilien-oberwil-lieli");

export default function ImmobilienOberwilLieli() {
  return <RegionPage region={REGION_OBERWIL} relatedRegions={related} />;
}