import React from "react";
import { Link } from "react-router-dom";
import { Home, Building, TrendingUp, Search, Settings, FileText, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const SERVICES = [
  {
    icon: Home,
    title: "Haus verkaufen",
    path: "/haus-verkaufen",
    desc: "Professioneller Verkauf Ihres Einfamilienhauses im Kanton Aargau – von der Bewertung bis zur Schlüsselübergabe.",
    keywords: "Hausverkauf, Einfamilienhaus, Doppeleinfamilienhaus, Reihenhaus",
  },
  {
    icon: Building,
    title: "Wohnung verkaufen",
    path: "/wohnung-verkaufen",
    desc: "Ihre Eigentumswohnung optimal vermarkten – mit professioneller Fotografie, 3D-Tour und aktivem Käufernetzwerk.",
    keywords: "ETW, Stockwerkeigentum, Attikawohnung",
  },
  {
    icon: TrendingUp,
    title: "Immobilienbewertung",
    path: "/immobilienbewertung",
    desc: "Kostenlose und unverbindliche Marktpreiseinschätzung – Online-Tool oder Besichtigung vor Ort.",
    keywords: "Bewertung, Marktwert, Preiseinschätzung",
  },
  {
    icon: Search,
    title: "Immobilienkauf",
    path: "/immobilienkauf",
    desc: "Suchauftrag und Kaufberatung – wir suchen aktiv nach Ihrer Traumimmobilie und vertreten Ihre Interessen.",
    keywords: "Suchauftrag, Kaufberatung, Beratung",
  },
  {
    icon: Settings,
    title: "Liegenschaftsverwaltung",
    path: "/liegenschaftsverwaltung",
    desc: "Professionelle Verwaltung Ihrer Mietobjekte im Kanton Aargau – zuverlässig und transparent.",
    keywords: "Mietverwaltung, MFH, Renditeobjekt",
  },
  {
    icon: FileText,
    title: "Erbschaft & Immobilien",
    path: "/erbschaft-immobilien",
    desc: "Diskrete und professionelle Begleitung beim Verkauf von Immobilien aus Erbschaften.",
    keywords: "Erbschaft, Nachlass, Erben",
  },
];

export default function Dienstleistungen() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Leistungen</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">
              Unsere Dienstleistungen
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Portmann Consulting bietet ein umfassendes Leistungsangebot rund um Ihre Immobilie – im Kanton Aargau und darüber hinaus.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.path} delay={i * 0.07}>
              <Link to={service.path} className="group block bg-white rounded-2xl border border-gray-100 p-8 hover:shadow-xl hover:border-[#4854A4]/20 transition-all duration-300">
                <div className="w-14 h-14 bg-[#4854A4]/10 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-[#4854A4]" />
                </div>
                <h2 className="font-bold text-xl text-slate-950 mb-3 group-hover:text-[#4854A4] transition-colors">
                  {service.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{service.desc}</p>
                <p className="text-xs text-gray-400 mb-5">{service.keywords}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#4854A4] group-hover:gap-3 transition-all">
                  Mehr erfahren <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}