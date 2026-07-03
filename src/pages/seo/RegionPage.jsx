import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, CheckCircle, ArrowRight, Star } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GoogleReviewWidget from "@/components/GoogleReviewWidget";

/**
 * Reusable region/location landing page.
 * Props: region (object with all content), relatedRegions (array)
 */
export default function RegionPage({ region, relatedRegions = [] }) {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <ScrollReveal>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-[#4854A4] flex-shrink-0" />
                <span className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest">{region.canton}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 leading-tight mb-4">
                Immobilienmakler {region.name}
              </h1>
              <p className="text-base text-gray-600 leading-relaxed mb-6">
                {region.intro}
              </p>
              <div className="space-y-2.5 mb-6">
                {region.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#4854A4] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{b}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/immobilienbewertung" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm">
                  Kostenlose Bewertung <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="tel:+41792815185" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-slate-950 text-slate-950 font-semibold rounded-full hover:bg-slate-950 hover:text-white transition-all text-sm">
                  <Phone className="w-4 h-4" /> Anrufen
                </a>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <img
              src={region.image || "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80"}
              alt={`Immobilien ${region.name}`}
              className="w-full rounded-2xl shadow-xl aspect-[4/3] object-cover"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#4854A4] py-10 md:py-14 mb-12 md:mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div className="py-2"><p className="text-2xl md:text-3xl font-extrabold mb-1">17+</p><p className="text-xs md:text-sm text-white/70">Google Bewertungen</p></div>
            <div className="py-2"><p className="text-2xl md:text-3xl font-extrabold mb-1">5.0★</p><p className="text-xs md:text-sm text-white/70">Durchschnittsbewertung</p></div>
            <div className="py-2"><p className="text-2xl md:text-3xl font-extrabold mb-1">10+</p><p className="text-xs md:text-sm text-white/70">Jahre Erfahrung</p></div>
            <div className="py-2"><p className="text-2xl md:text-3xl font-extrabold mb-1">100+</p><p className="text-xs md:text-sm text-white/70">Verkaufte Objekte</p></div>
          </div>
        </div>
      </section>

      {/* Services in Region */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
        <ScrollReveal>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-slate-950 mb-2">
            Unsere Dienstleistungen in {region.name}
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl text-sm md:text-base">
            Als erfahrener Immobilienmakler in {region.name} bieten wir Ihnen ein umfassendes Leistungsangebot.
          </p>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[
            { title: "Haus verkaufen", path: "/haus-verkaufen", desc: `Professioneller Hausverkauf in ${region.name} zum optimalen Marktpreis.` },
            { title: "Wohnung verkaufen", path: "/wohnung-verkaufen", desc: `Eigentumswohnung in ${region.name} erfolgreich vermarkten.` },
            { title: "Immobilienbewertung", path: "/immobilienbewertung", desc: `Kostenlose Marktpreiseinschätzung für Ihr Objekt in ${region.name}.` },
            { title: "Immobilienkauf", path: "/immobilienkauf", desc: `Suchauftrag und Kaufberatung für Immobilien in ${region.name}.` },
            { title: "Liegenschaftsverwaltung", path: "/liegenschaftsverwaltung", desc: `Professionelle Verwaltung Ihrer Liegenschaften in ${region.name}.` },
            { title: "Erbschaft & Nachlass", path: "/erbschaft-immobilien", desc: `Diskrete Abwicklung von Immobilien aus Erbschaften in ${region.name}.` },
          ].map((s, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <Link to={s.path} className="group flex flex-col bg-white rounded-2xl border border-gray-100 p-5 md:p-6 hover:shadow-lg hover:border-[#4854A4]/20 transition-all h-full">
                <h3 className="font-bold text-slate-950 mb-2 group-hover:text-[#4854A4] transition-colors">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4854A4]">
                  Mehr erfahren <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* About Region */}
      <section className="bg-[#F5F5F7] py-12 md:py-20 mb-12 md:mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <ScrollReveal>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 mb-4">
                Immobilienmarkt {region.name}
              </h2>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">{region.marketDesc}</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 mb-4 mt-6 lg:mt-0">FAQ – {region.name}</h2>
              <div className="space-y-3">
                {region.faqs.map((faq, i) => (
                  <details key={i} className="group bg-white rounded-xl overflow-hidden cursor-pointer">
                    <summary className="font-semibold text-slate-950 text-sm list-none flex items-center justify-between p-4 gap-4">
                      <span>{faq.q}</span>
                      <ArrowRight className="w-4 h-4 text-[#4854A4] group-open:rotate-90 transition-transform flex-shrink-0" />
                    </summary>
                    <div className="px-4 pb-4">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
        <ScrollReveal>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 mb-6">Das sagen unsere Kunden</h2>
        </ScrollReveal>
        <ScrollReveal>
          <GoogleReviewWidget maxReviews={3} />
        </ScrollReveal>
      </section>

      {/* Nearby Regions */}
      {relatedRegions.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
          <ScrollReveal>
            <h2 className="text-lg md:text-xl font-bold text-slate-950 mb-4">Wir sind auch in diesen Regionen tätig</h2>
          </ScrollReveal>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {relatedRegions.map((r) => (
              <Link key={r.path} to={r.path} className="px-5 py-2.5 bg-[#F5F5F7] text-sm font-medium text-slate-700 rounded-full hover:bg-[#4854A4] hover:text-white transition-all">
                {r.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-5">
        <ScrollReveal>
          <div className="bg-slate-950 rounded-2xl md:rounded-3xl p-8 md:p-10 text-center text-white">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold mb-3">
              Immobilie in {region.name} verkaufen?
            </h2>
            <p className="text-gray-400 text-sm md:text-base mb-6 max-w-xl mx-auto">
              Vereinbaren Sie ein kostenloses, unverbindliches Erstgespräch. Wir bewerten Ihre Immobilie und begleiten Sie durch den gesamten Verkaufsprozess.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/immobilienbewertung" className="px-6 py-3.5 bg-[#4854A4] text-white font-bold rounded-full hover:bg-[#3a4390] transition-all text-sm">
                Kostenlose Bewertung
              </Link>
              <a href="tel:+41792815185" className="px-6 py-3.5 bg-white text-slate-950 font-bold rounded-full hover:bg-gray-100 transition-all text-sm">
                +41 79 281 51 85
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}