import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, TrendingUp, Users, FileText, Handshake } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const STEPS = [
  { icon: TrendingUp, title: "Kostenlose Bewertung", desc: "Wir bewerten Ihre Immobilie kostenlos und unverbindlich mit einer realistischen Marktpreiseinschätzung." },
  { icon: FileText, title: "Professionelle Vermarktung", desc: "Hochwertige Fotos, 3D-Rundgang, Inserate auf allen relevanten Portalen und in unserem Netzwerk." },
  { icon: Users, title: "Käufersuche & Besichtigungen", desc: "Wir organisieren und führen alle Besichtigungen durch und qualifizieren potenzielle Käufer." },
  { icon: Handshake, title: "Verhandlung & Abschluss", desc: "Professionelle Verhandlung und Begleitung bis zum Notartermin – alles aus einer Hand." },
];

export default function Verkaufen() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Immobilie verkaufen</p>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 leading-tight mb-6">
                Ihre Immobilie verdient den besten Verkauf
              </h1>
              <p className="text-gray-600 leading-relaxed mb-8">
                Mit Portmann Consulting verkaufen Sie Ihre Immobilie günstig, fair und zum bestmöglichen Preis. Wir begleiten Sie vom Erstgespräch bis zum Notartermin – transparent, engagiert und professionell.
              </p>
              <div className="space-y-3 mb-8">
                {["Kostenlose Immobilienbewertung", "Professionelle Vermarktung", "Breites Käufernetzwerk", "Transparente Maklergebühr", "Persönliche Betreuung"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#4854A4] flex-shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/immobilienbewertung"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm"
              >
                Jetzt kostenlos bewerten <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <img
              src="https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/ef0ac56fb_generated_91ed29b4.png"
              alt="Modernes Schweizer Wohnhaus"
              className="w-full rounded-2xl shadow-2xl"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Verkaufsprozess</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950">So verkaufen wir Ihre Immobilie</h2>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 h-full text-center">
                  <div className="w-14 h-14 bg-[#4854A4]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <step.icon className="w-6 h-6 text-[#4854A4]" />
                  </div>
                  <div className="text-sm text-[#4854A4] font-bold mb-2">Schritt {i + 1}</div>
                  <h3 className="font-bold text-lg text-slate-950 mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 mb-4">
              Bereit für den nächsten Schritt?
            </h2>
            <p className="text-gray-600 mb-8">
              Kontaktieren Sie uns für eine kostenlose und unverbindliche Immobilienbewertung.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/immobilienbewertung" className="px-8 py-4 bg-[#4854A4] text-white font-bold rounded-full hover:bg-[#3a4390] transition-all text-sm">
                Kostenlose Bewertung
              </Link>
              <a href="tel:+41792815185" className="px-8 py-4 bg-slate-950 text-white font-bold rounded-full hover:bg-slate-800 transition-all text-sm">
                +41 79 281 51 85
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}