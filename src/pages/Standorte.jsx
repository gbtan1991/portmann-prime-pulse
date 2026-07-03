import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ALL_REGIONS } from "@/lib/seoData";

const REGION_DETAILS = [
  { path: "/immobilienmakler-aargau", name: "Kanton Aargau", desc: "Gesamter Kanton – Ihr Experte für alle Regionen im Aargau." },
  { path: "/immobilienmakler-freiamt", name: "Freiamt", desc: "Das Herz des Aargaus – von Muri bis Wohlen." },
  { path: "/immobilien-oberwil-lieli", name: "Oberwil-Lieli", desc: "Unser Heimatort – maximale lokale Kompetenz." },
  { path: "/immobilienmakler-muri", name: "Muri AG", desc: "Bezirkshauptort mit starkem Immobilienmarkt." },
  { path: "/immobilienmakler-bremgarten", name: "Bremgarten", desc: "Historische Kleinstadt an der Reuss." },
  { path: "/immobilienmakler-wohlen", name: "Wohlen", desc: "Grösste Gemeinde im Freiamt – attraktiv für Familien." },
  { path: "/immobilienmakler-lenzburg", name: "Lenzburg", desc: "Schlossstadt mit guter Bahnanbindung nach Zürich." },
  { path: "/immobilienmakler-aarau", name: "Aarau", desc: "Kantonshauptstadt – dynamischer Immobilienmarkt." },
  { path: "/immobilienmakler-baden", name: "Baden", desc: "Begehrter Wohnort nahe Zürich." },
  { path: "/immobilienmakler-zug", name: "Zug", desc: "Exklusiver Markt mit tiefen Steuern." },
];

export default function Standorte() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Regionen</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">
              Unsere Tätigkeitsgebiete
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Portmann Consulting ist in der ganzen Zentralschweiz und im Kanton Aargau tätig. Wählen Sie Ihre Region für spezifische Informationen.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REGION_DETAILS.map((region, i) => (
            <ScrollReveal key={region.path} delay={i * 0.05}>
              <Link to={region.path} className="group block bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-[#4854A4]/20 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#4854A4]/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#4854A4]" />
                  </div>
                  <h2 className="font-bold text-slate-950 group-hover:text-[#4854A4] transition-colors">{region.name}</h2>
                </div>
                <p className="text-sm text-gray-600 mb-4">{region.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4854A4]">
                  Mehr erfahren <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}