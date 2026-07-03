import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight, Phone, Star } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GoogleReviewWidget from "@/components/GoogleReviewWidget";

/**
 * Reusable service landing page.
 * Props: service (object with all content), relatedServices (array), relatedRegions (array)
 */
export default function ServicePage({ service, relatedServices = [], relatedRegions = [] }) {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <ScrollReveal>
            <div>
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">{service.category}</p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 leading-tight mb-4">
                {service.title}
              </h1>
              <p className="text-base text-gray-600 leading-relaxed mb-6">{service.intro}</p>
              <div className="space-y-2.5 mb-6">
                {service.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#4854A4] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{b}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/immobilienbewertung" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm">
                  Kostenlose Beratung <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="tel:+41792815185" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-slate-950 text-slate-950 font-semibold rounded-full hover:bg-slate-950 hover:text-white transition-all text-sm">
                  <Phone className="w-4 h-4" /> +41 79 281 51 85
                </a>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <img
              src={service.image || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"}
              alt={service.title}
              className="w-full rounded-2xl shadow-xl aspect-[4/3] object-cover"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Steps/Process */}
      {service.steps && (
        <section className="bg-[#F5F5F7] py-12 md:py-20 mb-12 md:mb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-5">
            <ScrollReveal>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 mb-2">So funktioniert es</h2>
              <p className="text-gray-600 text-sm md:text-base mb-8 max-w-2xl">{service.stepsIntro}</p>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {service.steps.map((step, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="bg-white rounded-2xl p-5 md:p-6 text-center h-full flex flex-col items-center">
                    <div className="w-11 h-11 bg-[#4854A4]/10 rounded-2xl flex items-center justify-center mb-3">
                      <span className="text-[#4854A4] font-extrabold text-lg">{i + 1}</span>
                    </div>
                    <h3 className="font-bold text-slate-950 mb-2 text-sm md:text-base">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Body Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <ScrollReveal>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 mb-4">{service.bodyTitle}</h2>
              <div className="space-y-4 text-sm md:text-base text-gray-600 leading-relaxed">
                {service.body.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </ScrollReveal>
          </div>
          <div className="lg:col-span-1">
            <ScrollReveal delay={0.1}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-5 lg:sticky lg:top-28">
                <h3 className="font-bold text-slate-950 mb-4">Jetzt anfragen</h3>
                <div className="flex items-center gap-3 mb-4 p-3 bg-[#F5F5F7] rounded-xl">
                  <img
                    src="https://portmannconsulting.ch/wp-content/uploads/sites/13/2025/09/Dani-Portmann_opt.webp"
                    alt="Dani Portmann"
                    className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                  />
                  <div>
                    <p className="font-bold text-sm text-slate-950">Dani Portmann</p>
                    <p className="text-xs text-gray-500">Ihr persönlicher Berater</p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <a href="tel:+41792815185" className="flex items-center justify-center gap-2 w-full py-3 bg-[#4854A4] text-white text-sm font-semibold rounded-xl hover:bg-[#3a4390] transition-colors">
                    <Phone className="w-4 h-4" /> Anrufen
                  </a>
                  <Link to="/kontakt" className="flex items-center justify-center gap-2 w-full py-3 bg-gray-100 text-slate-950 text-sm font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                    Kontaktformular
                  </Link>
                  <a href="https://wa.me/41792815185" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 text-white text-sm font-semibold rounded-xl hover:bg-green-600 transition-colors">
                    WhatsApp
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faqs?.length > 0 && (
        <section className="bg-[#F5F5F7] py-12 md:py-20 mb-12 md:mb-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-5">
            <ScrollReveal>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 mb-6">Häufige Fragen</h2>
            </ScrollReveal>
            <div className="space-y-3">
              {service.faqs.map((faq, i) => (
                <ScrollReveal key={i} delay={i * 0.05}>
                  <details className="group bg-white rounded-xl overflow-hidden cursor-pointer">
                    <summary className="font-semibold text-slate-950 text-sm list-none flex items-center justify-between p-4 gap-4">
                      <span>{faq.q}</span>
                      <ArrowRight className="w-4 h-4 text-[#4854A4] group-open:rotate-90 transition-transform flex-shrink-0" />
                    </summary>
                    <div className="px-4 pb-4">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </details>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-8 md:mb-12">
          <ScrollReveal>
            <h2 className="text-lg font-bold text-slate-950 mb-4">Verwandte Dienstleistungen</h2>
          </ScrollReveal>
          <div className="flex flex-wrap gap-2">
            {relatedServices.map((s) => (
              <Link key={s.path} to={s.path} className="px-4 py-2 bg-[#F5F5F7] text-sm font-medium text-slate-700 rounded-full hover:bg-[#4854A4] hover:text-white transition-all">
                {s.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Money Page Grid: Service × Region */}
      {relatedRegions.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
          <ScrollReveal>
            <h2 className="text-lg font-bold text-slate-950 mb-4">In Ihrer Region</h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {relatedRegions.map((r) => (
              <Link key={r.path} to={r.path} className="block p-3 md:p-4 bg-white rounded-xl border border-gray-100 hover:border-[#4854A4]/30 hover:shadow-md transition-all">
                <p className="font-semibold text-slate-950 text-xs md:text-sm leading-snug">{service.shortTitle || service.title}</p>
                <p className="text-xs text-[#4854A4] mt-1">{r.name}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Google Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mb-12 md:mb-20">
        <ScrollReveal>
          <GoogleReviewWidget maxReviews={3} />
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-5">
        <ScrollReveal>
          <div className="bg-slate-950 rounded-2xl md:rounded-3xl p-8 md:p-10 text-center text-white">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold mb-3">Bereit für den nächsten Schritt?</h2>
            <p className="text-gray-400 text-sm md:text-base mb-6">Kontaktieren Sie uns für ein kostenloses, unverbindliches Beratungsgespräch.</p>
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