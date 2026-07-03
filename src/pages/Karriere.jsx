import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Clock, Users, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Karriere() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Karriere</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">Stellenangebot</h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              Portmann Consulting bietet umfassende Immobilien-Services. Unser Wissen, Erfahrung, Integrität und Netzwerk sind die Grundpfeiler des Unternehmens.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-lg p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-[#4854A4]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-6 h-6 text-[#4854A4]" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-950 mb-1">Immobilienberater/-in</h2>
                <div className="flex flex-wrap gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3.5 h-3.5" /> Teilzeit
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Users className="w-3.5 h-3.5" /> Vertrieb und Management
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Briefcase className="w-3.5 h-3.5" /> Immobilien
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <h3 className="font-semibold text-sm text-slate-950 mb-1">Vorkenntnisse</h3>
                <p className="text-sm text-gray-600">Erfahrung im Immobilienbereich oder Verkaufserfahrung</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm text-slate-950 mb-1">Was wir bieten</h3>
                <p className="text-sm text-gray-600">
                  Willst Du auch ein Teil davon werden? Für weitere Details wende Dich an Dani Portmann.
                </p>
              </div>
            </div>

            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#d9431d] transition-colors text-sm"
            >
              Kontakt aufnehmen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* General Application */}
        <ScrollReveal delay={0.2}>
          <div className="max-w-2xl mx-auto mt-8 bg-[#F5F5F7] rounded-2xl p-8 text-center">
            <h3 className="font-bold text-lg text-slate-950 mb-3">Initiativbewerbung</h3>
            <p className="text-sm text-gray-600 mb-6">
              Keine passende Stelle gefunden? Senden Sie uns Ihre Initiativbewerbung – wir freuen uns, von Ihnen zu hören.
            </p>
            <a href="mailto:dani.portmann@portmannconsulting.ch" className="inline-flex items-center gap-2 text-[#4854A4] font-semibold text-sm">
              dani.portmann@portmannconsulting.ch <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}