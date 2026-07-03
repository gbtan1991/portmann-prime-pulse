import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Home as HomeIcon, TrendingUp, Award, Users, CheckCircle, Phone, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PROPERTIES, REFERENCE_PROPERTIES } from "@/lib/data";
import GoogleReviewWidget from "@/components/GoogleReviewWidget";

const STATS = [
  { value: "50+", label: "Verkaufte Immobilien" },
  { value: "5.0", label: "Google Bewertung" },
  { value: "Seit 2019", label: "Am Markt" },
  { value: "17+", label: "Rezensionen" },
];

const SERVICES = [
  { icon: HomeIcon, title: "Immobilienverkauf", desc: "Professioneller Verkauf Ihrer Immobilie zum bestmöglichen Preis – mit Leidenschaft und Erfahrung." },
  { icon: TrendingUp, title: "Immobilienbewertung", desc: "Kostenlose und präzise Online-Einschätzung des aktuellen Marktwertes Ihrer Immobilie." },
  { icon: Award, title: "Beratung & Begleitung", desc: "Persönliche Betreuung vom Erstgespräch bis zum Notartermin – transparent und fair." },
  { icon: Users, title: "Käufersuche", desc: "Zugang zu einem breiten Netzwerk qualifizierter Käufer in der Region." },
];

const REVIEWS = [
  { name: "Dario Wieland", text: "Sehr professionelle und zuverlässige Beratung im Immobilienbereich. Persönlicher Service, transparente Kommunikation und spürbare Erfahrung im Verkaufsprozess." },
  { name: "Reto", text: "Wir haben über Herrn Portmann eine tolle Wohnung in Bremgarten gekauft. Alles lief absolut reibungslos und wir haben uns während der ganzen Abwicklung gut aufgehoben gefühlt." },
  { name: "Noah Moser", text: "Vielen Dank an Dani Portmann für den professionellen Verkauf meiner Immobilie. Alles lief reibungslos, zuverlässig und sehr engagiert. Absolute Empfehlung!" },
  { name: "Franz Stutz", text: "Dani Portmann hat mich nicht zum ersten Mal vertreten. Das sagt schon vieles! Immer erreichbar. Immobilie gut und realistisch eingeschätzt." },
];

export default function Home() {
  const featuredProperties = PROPERTIES.slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/f6101d0f1_generated_b8fc2c3b.png"
            alt="Luxuriöse Schweizer Immobilie bei Sonnenuntergang"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-5 pt-28 sm:pt-32 pb-28 sm:pb-32 w-full">
          <div className="max-w-xl">
            <ScrollReveal>
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">
                Ihr Immobilienberater in der Region
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
                Immobilienverkauf mit{" "}
                <span className="text-[#4854A4]">langjähriger Erfahrung</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-base text-gray-300 leading-relaxed mb-7 max-w-md">
                Wir verkaufen Immobilien mit Leidenschaft und verhandeln so, als wären es unsere eigenen. Ihr vertrauenswürdiger Partner im Aargau.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/immobilienbewertung"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm"
                >
                  Kostenlose Bewertung
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/immobilien"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/20 transition-all border border-white/20 text-sm"
                >
                  Immobilien ansehen
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-5 py-4 md:py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <div key={i} className="text-center py-1">
                <p className="text-xl md:text-2xl lg:text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="text-xs text-gray-300 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal>
              <div>
                <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Über uns</p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 leading-tight mb-6">
                  Ihre Bedürfnisse im Fokus
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Seit 2022 arbeite ich als Immobilienberater bei Portmann Consulting und habe mich auf den professionellen und erfolgreichen Verkauf von Wohnimmobilien spezialisiert. Mein Fokus liegt darauf, für meine Kunden den bestmöglichen Verkaufspreis zu erzielen – und das auf eine transparente und vertrauensvolle Art.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Kontaktieren Sie uns noch heute, damit wir Ihnen helfen können, Ihre Immobilie erfolgreich zu verkaufen. Mit Portmann Consulting haben Sie einen vertrauenswürdigen Partner an Ihrer Seite, der Sie durch den gesamten Verkaufsprozess begleitet.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/team" className="inline-flex items-center gap-2 text-[#4854A4] font-semibold text-sm hover:gap-3 transition-all">
                    Unser Team kennenlernen <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/kontakt" className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm hover:gap-3 transition-all">
                    Kontakt aufnehmen <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative mt-8 lg:mt-0">
                <img
                  src="https://portmannconsulting.ch/wp-content/uploads/sites/13/2023/03/Bild-Visitenkarte-116A1994_opt.jpg"
                  alt="Dani Portmann – Immobilienberater"
                  className="w-full rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-white rounded-xl p-4 md:p-5 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#4854A4]/10 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 md:w-6 md:h-6 text-[#4854A4]" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-950 text-sm">Style Points Gold</p>
                      <p className="text-xs text-gray-500">Lifestyle Guide Award</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 md:py-24 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-14">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Unsere Dienstleistungen</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950">
                Was wir für Sie tun
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-500 group">
                  <div className="w-14 h-14 bg-[#4854A4]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#4854A4] transition-colors duration-500">
                    <service.icon className="w-6 h-6 text-[#4854A4] group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-950 mb-3">{service.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-8 md:mb-12">
              <div>
                <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Aktuelle Objekte</p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950">
                  Immobilien entdecken
                </h2>
              </div>
              <Link to="/immobilien" className="hidden md:inline-flex items-center gap-2 text-[#4854A4] font-semibold text-sm hover:gap-3 transition-all">
                Alle Immobilien <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop, i) => (
              <ScrollReveal key={prop.id} delay={i * 0.1}>
                <Link to={`/immobilien/${prop.id}`} className="group block">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-5">
                    <img
                      src={prop.image}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {prop.badge && (
                      <span className="absolute top-4 right-4 px-3 py-1.5 bg-[#4854A4] text-white text-xs font-semibold rounded-full">
                        {prop.badge}
                      </span>
                    )}
                    {prop.virtualTour && (
                      <span className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-slate-950 text-xs font-semibold rounded-full">
                        360° Tour
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">{prop.location}</p>
                    <h3 className="font-bold text-slate-950 mb-2 line-clamp-2 group-hover:text-[#4854A4] transition-colors">
                      {prop.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      {prop.rooms && <span>{prop.rooms} Zimmer</span>}
                      {prop.area && <span>{prop.area} m²</span>}
                    </div>
                    <p className="font-bold text-[#4854A4] text-lg mt-3">{prop.price}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/immobilien" className="inline-flex items-center gap-2 text-[#4854A4] font-semibold text-sm">
              Alle Immobilien <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST / REVIEWS */}
      <section className="py-16 md:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-14">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Kundenstimmen</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
                Das sagen unsere Kunden
              </h2>
              <div className="flex items-center justify-center gap-2 mb-2">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-400 text-sm">5.0 basierend auf 17 Google Rezensionen</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {REVIEWS.map((review, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 h-full">
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">"{review.text}"</p>
                  <p className="font-semibold text-white text-sm">{review.name}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="mt-10">
              <GoogleReviewWidget maxReviews={3} showAllLink={false} dark={true} />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <div className="text-center mt-6">
              <Link to="/bewertungen" className="inline-flex items-center gap-2 text-[#4854A4] font-semibold text-sm hover:gap-3 transition-all">
                Alle Bewertungen ansehen <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <ScrollReveal>
            <div className="relative bg-[#4854A4] rounded-2xl md:rounded-3xl overflow-hidden p-8 md:p-12 lg:p-16 text-center">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-white rounded-full" />
                <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white rounded-full" />
              </div>
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
                  Immobilie verkaufen? Wir sind für Sie da.
                </h2>
                <p className="text-white/80 text-base max-w-xl mx-auto mb-7">
                  Kontaktieren Sie uns noch heute für eine kostenlose Immobilienbewertung. Transparent und fair durch den gesamten Verkaufsprozess.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/immobilienbewertung"
                    className="px-8 py-4 bg-white text-[#4854A4] font-bold rounded-full hover:shadow-xl transition-all text-sm"
                  >
                    Kostenlose Bewertung starten
                  </Link>
                  <a
                    href="tel:+41792815185"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 text-white font-semibold rounded-full hover:bg-white/30 transition-all text-sm"
                  >
                    <Phone className="w-4 h-4" /> +41 79 281 51 85
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-[#F5F5F7]">
        <div className="max-w-3xl mx-auto px-4 sm:px-5">
          <ScrollReveal>
            <div className="text-center mb-8 md:mb-12">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">FAQ</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950">
                Häufig gestellte Fragen
              </h2>
            </div>
          </ScrollReveal>
          {[
            { q: "Was kostet die Immobilienbewertung?", a: "Die Erstbewertung Ihrer Immobilie ist bei uns komplett kostenlos und unverbindlich. Wir geben Ihnen eine realistische Einschätzung des Marktwertes basierend auf aktuellen Marktdaten." },
            { q: "Wie lange dauert ein Immobilienverkauf?", a: "Die Verkaufsdauer hängt von verschiedenen Faktoren wie Lage, Zustand und Preisgestaltung ab. In der Regel verkaufen wir Immobilien innerhalb von 2-6 Monaten. Durch unsere Erfahrung und unser Netzwerk erzielen wir oft schnellere Ergebnisse." },
            { q: "Welche Regionen decken Sie ab?", a: "Wir sind primär in den Kantonen Aargau, Zürich, Zug, Luzern und Bern tätig. Grundsätzlich betreuen wir aber Objekte in der gesamten Deutschschweiz und im Tessin." },
            { q: "Welche Kosten entstehen beim Verkauf?", a: "Unsere Maklergebühr ist fair und transparent. Wir beraten Sie gerne persönlich über die anfallenden Kosten. Es fallen keine versteckten Gebühren an." },
            { q: "Wie läuft der Verkaufsprozess ab?", a: "Nach der kostenlosen Bewertung erstellen wir eine professionelle Vermarktungsstrategie, organisieren Besichtigungen und begleiten Sie bis zum Notartermin – alles aus einer Hand." },
          ].map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <details className="group bg-white rounded-xl mb-2.5 overflow-hidden">
                <summary className="flex items-center justify-between p-4 md:p-5 cursor-pointer text-left gap-4">
                  <span className="font-semibold text-slate-950 text-sm md:text-base">{faq.q}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-open:rotate-90 transition-transform flex-shrink-0" />
                </summary>
                <div className="px-4 md:px-5 pb-4 md:pb-5 text-sm text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}