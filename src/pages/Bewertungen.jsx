import React from "react";
import { Link } from "react-router-dom";
import { Star, ExternalLink, ArrowRight, Shield, Heart, TrendingUp, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { REVIEWS_FULL, GOOGLE_REVIEWS } from "@/lib/data";
import GoogleReviewWidget from "@/components/GoogleReviewWidget";

const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Portmann+Consulting+GmbH/data=!4m2!3m1!1s0x0:0x4a9d416ef7237f5c";
const GOOGLE_REVIEW_URL = "https://g.page/r/CVd_I_duQZ1KEB0/review";

function GoogleLogo({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

const WHY_ITEMS = [
  {
    icon: Shield,
    title: "Vertrauen schafft Sicherheit",
    text: "Beim Immobilienverkauf geht es um Ihr wichtigstes Gut. Echte Bewertungen von echten Kunden helfen Interessierten, die richtige Entscheidung zu treffen. Transparente Rückmeldungen schaffen die Vertrauensbasis, die für einen erfolgreichen Verkauf entscheidend ist.",
  },
  {
    icon: TrendingUp,
    title: "Transparenz als Erfolgsfaktor",
    text: "Wir zeigen, was wir leisten – ohne Hochglanzversprechen. Jede Bewertung spiegelt eine echte Erfahrung wider. Diese Offenheit unterscheidet professionelle Beratung von oberflächlichem Marketing und ist ein zentraler Bestandteil unserer Unternehmensphilosophie.",
  },
  {
    icon: Heart,
    title: "Qualität, die messbar ist",
    text: "5.0 Sterne über 17 Bewertungen sind kein Zufall, sondern das Ergebnis konsequenter Arbeit. Jedes abgeschlossene Mandat, jeder erfolgreich begleitete Verkauf und jede ehrliche Rückmeldung trägt dazu bei, den Standard kontinuierlich hochzuhalten.",
  },
  {
    icon: MessageCircle,
    title: "Kontinuierliche Verbesserung",
    text: "Kein Service ist perfekt – und das wissen wir. Deshalb nehmen wir jede Rückmeldung ernst, ob positiv oder kritisch. Ihr Feedback hilft uns, Prozesse zu optimieren, noch gezielter auf Kundenbedürfnisse einzugehen und die Beratungsqualität dauerhaft zu verbessern.",
  },
];

export default function Bewertungen() {
  return (
    <div className="pt-24 pb-20">
      {/* Schema JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Portmann Consulting GmbH",
        "url": "https://portmannconsulting.ch",
        "telephone": "+41792815185",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Juchächerstrasse 11",
          "addressLocality": "Oberwil-Lieli",
          "postalCode": "8966",
          "addressCountry": "CH"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5.0",
          "reviewCount": "17",
          "bestRating": "5",
          "worstRating": "1"
        }
      })}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-5">

        {/* Breadcrumb */}
        <nav className="mb-8 text-xs text-gray-400">
          <Link to="/" className="hover:text-[#4854A4]">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-600">Bewertungen</span>
        </nav>

        {/* HERO */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center gap-2 bg-[#F5F5F7] rounded-full px-4 py-2 mb-6">
              <GoogleLogo size={18} />
              <span className="text-sm font-semibold text-gray-600">Verifizierte Google Bewertungen</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 mb-6 leading-tight">
              Ihre Meinung ist<br className="hidden sm:block" /> uns wichtig
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              Jede Rückmeldung zählt – ob positiv oder kritisch. Ehrliches Feedback hilft uns, unseren Service kontinuierlich zu verbessern und noch besser auf die Bedürfnisse unserer Kunden einzugehen. Wir schätzen jede Erfahrung, die Sie mit uns geteilt haben, und nehmen jedes Anliegen ernst. Ihre Meinung ist nicht nur willkommen – sie ist ein wesentlicher Teil unserer Arbeit und Grundlage für langfristiges Vertrauen.
            </p>
            {/* Rating Summary Card */}
            <div className="inline-flex flex-col items-center bg-white border border-gray-100 rounded-2xl px-8 py-6 shadow-lg mb-8">
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-7 h-7 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-5xl font-extrabold text-slate-950 leading-none mb-2">5.0</p>
              <p className="text-sm text-gray-500 mb-5">basierend auf 17 Google Rezensionen</p>
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4285F4] text-white font-bold rounded-full hover:bg-[#3367d6] transition-all text-sm"
                >
                  <Star className="w-4 h-4 fill-current" />
                  Jetzt Bewertung abgeben
                </a>
                <Link
                  to="/feedback"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Internes Feedback
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Google Review Widget */}
        <ScrollReveal>
          <div className="mb-16 md:mb-24">
            <GoogleReviewWidget maxReviews={3} showAllLink={false} />
          </div>
        </ScrollReveal>

        {/* Alle Google Bewertungen */}
        <div className="mb-16 md:mb-24">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-slate-950 mb-2">Alle Google Bewertungen</h2>
            <p className="text-gray-500 text-sm mb-8">Nur echte, verifizierte Bewertungen von Google.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GOOGLE_REVIEWS.map((review, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 h-full hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#4854A4] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">{review.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-950 text-sm">{review.name}</p>
                      <p className="text-xs text-gray-400">{review.time}</p>
                    </div>
                    <GoogleLogo size={16} />
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">"{review.text}"</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* WARUM BEWERTUNGEN WICHTIG SIND */}
        <div className="mb-16 md:mb-24">
          <ScrollReveal>
            <div className="text-center mb-10">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Unser Anspruch</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950">
                Warum Bewertungen wichtig sind
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {WHY_ITEMS.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-[#F5F5F7] rounded-2xl p-6 md:p-8 h-full">
                  <div className="w-12 h-12 bg-[#4854A4]/10 rounded-xl flex items-center justify-center mb-5">
                    <item.icon className="w-5 h-5 text-[#4854A4]" />
                  </div>
                  <h3 className="font-bold text-slate-950 mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Persönliche Referenzen */}
        <div className="mb-16 md:mb-24">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-slate-950 mb-2">Persönliche Referenzen</h2>
            <p className="text-gray-500 text-sm mb-8">Schriftliches Feedback von Kunden, mit deren Einverständnis.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-5">
            {REVIEWS_FULL.map((review, i) => (
              <ScrollReveal key={i} delay={i * 0.04}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 h-full">
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4 italic">"{review.text}"</p>
                  <p className="font-semibold text-slate-950 text-sm">– {review.name}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* MAIN CTA */}
        <ScrollReveal>
          <div className="bg-[#4854A4] rounded-2xl md:rounded-3xl p-8 md:p-14 text-center mb-10 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-white rounded-full" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white rounded-full" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-center mb-5">
                <GoogleLogo size={44} />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
                Waren Sie zufrieden?
              </h2>
              <p className="text-white/80 max-w-md mx-auto mb-8 text-sm md:text-base leading-relaxed">
                Teilen Sie Ihre Erfahrung auf Google – Ihre Bewertung hilft anderen Kunden und trägt dazu bei, ehrliche Einblicke in unsere Arbeit zu ermöglichen.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#4854A4] font-bold rounded-full hover:shadow-xl transition-all text-sm"
                >
                  <Star className="w-4 h-4 fill-[#4854A4]" />
                  Jetzt Bewertung abgeben
                </a>
                <Link
                  to="/feedback"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 text-white font-semibold rounded-full hover:bg-white/30 transition-all text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Privates Feedback senden
                </Link>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 text-white font-semibold rounded-full hover:bg-white/30 transition-all text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Google Profil ansehen
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Internal Links */}
        <ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link to="/kontakt" className="group flex items-center justify-between bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-[#4854A4]/30 hover:shadow-md transition-all">
              <span className="font-semibold text-slate-950 text-sm group-hover:text-[#4854A4]">Kontakt aufnehmen</span>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#4854A4]" />
            </Link>
            <Link to="/immobilienbewertung" className="group flex items-center justify-between bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-[#4854A4]/30 hover:shadow-md transition-all">
              <span className="font-semibold text-slate-950 text-sm group-hover:text-[#4854A4]">Kostenlose Bewertung</span>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#4854A4]" />
            </Link>
            <Link to="/dienstleistungen" className="group flex items-center justify-between bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-[#4854A4]/30 hover:shadow-md transition-all">
              <span className="font-semibold text-slate-950 text-sm group-hover:text-[#4854A4]">Unsere Dienstleistungen</span>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#4854A4]" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}