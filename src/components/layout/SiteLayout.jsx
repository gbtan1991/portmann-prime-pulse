import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import MobileCTA from "@/components/layout/MobileCTA";

export default function SiteLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileCTA />
      {/* Spacer for mobile CTA */}
      <div className="h-16 lg:hidden" />
    </div>
  );
}