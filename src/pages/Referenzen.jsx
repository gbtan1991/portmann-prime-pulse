import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { REFERENCE_PROPERTIES } from "@/lib/data";

const STATUS_COLORS = {
  Verkauft: "bg-green-100 text-green-700",
  Vermietet: "bg-blue-100 text-blue-700",
};

export default function Referenzen() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Referenzen</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">
              Unsere Referenzobjekte
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Hier finden Sie eine Auswahl an erfolgreich verkauften und vermieteten Immobilien.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REFERENCE_PROPERTIES.map((prop, i) => (
            <ScrollReveal key={prop.id} delay={i * 0.05}>
              <div className="group">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-5">
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[30%]"
                    loading="lazy"
                  />
                  <span className={`absolute top-4 right-4 px-3 py-1.5 text-xs font-semibold rounded-full ${STATUS_COLORS[prop.status] || "bg-gray-100 text-gray-700"}`}>
                    {prop.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-1">{prop.location}</p>
                <h3 className="font-bold text-slate-950 line-clamp-2 leading-snug">{prop.title}</h3>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}