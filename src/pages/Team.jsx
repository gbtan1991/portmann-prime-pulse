import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, ArrowRight, Star, Shield, Heart, Eye, Users, Zap, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { TEAM_MEMBERS, GOOGLE_REVIEWS } from "@/lib/data";

const VALUES = [
  {
    icon: Shield,
    title: "Vertrauen & Seriosität",
    desc: "Wir handeln stets im Interesse unserer Kunden – transparent, ehrlich und ohne versteckte Absichten. Vertrauen ist die Grundlage jeder erfolgreichen Zusammenarbeit und das Fundament unseres Unternehmens.",
  },
  {
    icon: Heart,
    title: "Persönliche Betreuung",
    desc: "Jede Immobilie ist einzigartig – genau wie jeder Kunde. Wir nehmen uns die Zeit, Ihre individuelle Situation zu verstehen und begleiten Sie persönlich durch den gesamten Kauf- oder Verkaufsprozess.",
  },
  {
    icon: Eye,
    title: "Transparenz",
    desc: "Offene Kommunikation ist uns wichtig. Wir informieren Sie proaktiv, erklären jeden Schritt verständlich und halten Sie jederzeit auf dem Laufenden – ohne Fachjargon und ohne Überraschungen.",
  },
  {
    icon: Zap,
    title: "Effizienz & Reaktionsschnelligkeit",
    desc: "Immobilienmärkte bewegen sich schnell. Wir reagieren zügig auf Anfragen, handeln entschlossen und vermeiden unnötige Wartezeiten – damit Ihre Immobilie zum bestmöglichen Preis und in kürzester Zeit vermittelt wird.",
  },
  {
    icon: Users,
    title: "Kundennähe",
    desc: "Wir sind für unsere Kunden da – auch nach dem Abschluss. Unser Ziel ist nicht die schnelle Transaktion, sondern eine langfristige Beziehung, die auf gegenseitigem Respekt und echter Wertschätzung beruht.",
  },
  {
    icon: Star,
    title: "Qualität",
    desc: "Von der professionellen Fotografie über die rechtssichere Vertragsgestaltung bis hin zur gezielten Vermarktung – wir setzen bei jedem Detail auf höchste Qualität, weil Ihre Immobilie nichts weniger verdient.",
  },
];

const TEAM_BIO = {
  "Dani Portmann": "Dani Portmann ist Inhaber und Gründer von Portmann Consulting. Seit 2019 begleitet er Privatpersonen und Investoren beim Kauf und Verkauf von Wohnimmobilien im Aargau und darüber hinaus. Mit über 50 erfolgreich vermittelten Objekten und einer Google-Bewertung von 5.0 Sternen steht er für Verlässlichkeit, Marktkenntnis und persönlichen Einsatz. Dani Portmann verhandelt so, als wäre es seine eigene Immobilie.",
  "Abdel Mahfouz": "Abdel Mahfouz verstärkt das Team von Portmann Consulting als Immobilienberater. Er unterstützt Käufer und Verkäufer bei der Suche nach der passenden Immobilie und bringt dabei Engagement, Empathie und strukturierte Arbeitsweise mit. Seine Mehrsprachigkeit ist ein Vorteil bei der Betreuung eines vielfältigen Kundenkreises.",
  "Lars Portmann": "Lars Portmann ist als Immobilienberater bei Portmann Consulting tätig. Er betreut Kunden in der Region Aargau und bringt frische Perspektiven und modernes Marktverständnis in die tägliche Arbeit ein. Sein Fokus liegt auf einer sorgfältigen und strukturierten Begleitung vom ersten Kontakt bis zum erfolgreichen Abschluss.",
};

const TEAM_SPECIALTY = {
  "Dani Portmann": "Immobilienverkauf, Bewertung, Verhandlung",
  "Abdel Mahfouz": "Käuferberatung, Besichtigungen",
  "Lars Portmann": "Immobilienberatung, Kundenbetreuung",
};

const TEAM_LANGUAGES = {
  "Dani Portmann": "Deutsch",
  "Abdel Mahfouz": "Deutsch, Arabisch, Französisch",
  "Lars Portmann": "Deutsch",
};

export default function Team() {
  const [formSent, setFormSent] = useState(false);

  return (
    <div>
      {/* 1. HERO */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-slate-950 via-slate-900 to-[#4854A4]/40 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#4854A4] rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-5 text-center">
          <ScrollReveal>
            <p className="text-[#8B96D4] font-semibold text-xs uppercase tracking-widest mb-4">Portmann Consulting GmbH</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
              Lernen Sie unser Team kennen
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              Hinter Portmann Consulting steht ein engagiertes Team mit einem klaren Ziel: Ihre Immobilie professionell, transparent und zum bestmöglichen Preis zu vermitteln. Wir sind spezialisiert auf den Verkauf von Wohnimmobilien im Kanton Aargau und der Deutschschweiz. Seit 2019 haben wir über 50 Objekte erfolgreich verkauft – mit einer Google-Bewertung von 5.0 Sternen und Kunden, die uns immer wieder weiterempfehlen. Bei uns erhalten Sie persönliche Betreuung, keine anonymen Prozesse.
            </p>
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm"
            >
              Kontakt aufnehmen <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. TEAM MEMBERS */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Unser Team</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950">Die Menschen hinter Portmann Consulting</h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {TEAM_MEMBERS.map((member, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 group">
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl text-slate-950 mb-0.5">{member.name}</h3>
                    <p className="text-sm text-[#4854A4] font-semibold mb-4">{member.role}</p>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">
                      {TEAM_BIO[member.name]}
                    </p>
                    <div className="space-y-2 text-xs text-gray-500 border-t border-gray-100 pt-4">
                      <div className="flex gap-2">
                        <span className="font-semibold text-slate-700 min-w-[90px]">Spezialgebiet:</span>
                        <span>{TEAM_SPECIALTY[member.name]}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-slate-700 min-w-[90px]">Sprachen:</span>
                        <span>{TEAM_LANGUAGES[member.name]}</span>
                      </div>
                    </div>
                    {member.phone && (
                      <div className="mt-4 flex flex-col gap-2">
                        <a href={`tel:${member.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#4854A4] transition-colors">
                          <Phone className="w-4 h-4" /> {member.phone}
                        </a>
                        <a href={`mailto:${member.email}`} className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#4854A4] transition-colors">
                          <Mail className="w-4 h-4" /> {member.email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WERTE */}
      <section className="py-20 md:py-28 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Unsere Werte</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950">Was uns antreibt</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((val, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-7 h-full hover:shadow-lg transition-all duration-400 group">
                  <div className="w-12 h-12 bg-[#4854A4]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#4854A4] transition-colors duration-400">
                    <val.icon className="w-5 h-5 text-[#4854A4] group-hover:text-white transition-colors duration-400" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-950 mb-3">{val.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WARUM MIT UNS */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-10">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Die richtige Wahl</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 mb-8">Warum Kunden mit uns arbeiten</h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-5">
              <p>
                Beim Immobilienverkauf zählen zwei Dinge: der richtige Preis und das richtige Timing. Beides erfordert Marktkenntnis, Erfahrung und ein belastbares Netzwerk. Genau das bringen wir mit. Unser Prozess beginnt mit einer ehrlichen, kostenlosen Bewertung Ihrer Immobilie – basierend auf echten Marktdaten, nicht auf Wunschdenken.
              </p>
              <p>
                Danach erstellen wir ein professionelles Vermarktungskonzept: hochwertige Fotos, ansprechende Objektunterlagen, gezielte Inserate auf den relevanten Plattformen und – wo sinnvoll – virtuelle 3D-Rundgänge. Wir präsentieren Ihre Immobilie so, dass sie die richtigen Käufer anzieht.
              </p>
              <p>
                Besichtigungen übernehmen wir vollständig. Wir qualifizieren Interessenten vorab, koordinieren Termine und führen die Gespräche professionell. Sie müssen sich um nichts kümmern. Sobald ein seriöser Käufer gefunden ist, begleiten wir die Verhandlungen, prüfen die Bonität und begleiten Sie bis zum Notartermin.
              </p>
              <p>
                Was Kunden an uns schätzen: Wir sind immer erreichbar, kommunizieren klar und handeln im Interesse des Verkäufers. Wir verkaufen Immobilien so, als wären es unsere eigenen. Kein Auftrag ist zu gross oder zu komplex – und kein Kunde wird bei uns zur Nummer.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. GOOGLE BEWERTUNGEN */}
      <section className="py-20 md:py-28 bg-slate-950">
        <div className="max-w-7xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-[#8B96D4] font-semibold text-xs uppercase tracking-widest mb-3">Google Bewertungen</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Das sagen unsere Kunden</h2>
              {/* Rating display */}
              <div className="inline-flex items-center gap-3 bg-white/10 rounded-2xl px-6 py-4 mt-2">
                <div>
                  <p className="text-4xl font-extrabold text-white">5.0</p>
                  <p className="text-xs text-gray-400">von 5</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400">17 Google Rezensionen</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {GOOGLE_REVIEWS.map((review, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 h-full flex flex-col">
                  <div className="flex gap-1 mb-3">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed flex-1 mb-4">"{review.text}"</p>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-white text-sm">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.time}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center">
              <a
                href="https://www.google.com/search?q=Portmann+Consulting+GmbH+Bewertungen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-950 font-semibold rounded-full hover:shadow-xl transition-all text-sm"
              >
                Alle Google Bewertungen ansehen <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. KONTAKT */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-[#4854A4] font-semibold text-xs uppercase tracking-widest mb-3">Jetzt in Kontakt treten</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 mb-4">Wir freuen uns, Sie kennenzulernen</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Ob Sie eine Immobilie verkaufen, kaufen oder einfach eine unverbindliche Bewertung wünschen – wir sind für Sie da.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact options */}
            <ScrollReveal>
              <div className="space-y-4">
                <a
                  href="tel:+41792815185"
                  className="flex items-center gap-4 bg-[#F5F5F7] rounded-2xl p-5 hover:bg-[#4854A4] hover:text-white transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#4854A4]/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Phone className="w-5 h-5 text-[#4854A4] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm group-hover:text-white">Telefon</p>
                    <p className="text-gray-500 text-sm group-hover:text-white/80">+41 79 281 51 85</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/41792815185"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#F5F5F7] rounded-2xl p-5 hover:bg-green-500 hover:text-white transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <MessageCircle className="w-5 h-5 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm group-hover:text-white">WhatsApp</p>
                    <p className="text-gray-500 text-sm group-hover:text-white/80">Direkt chatten</p>
                  </div>
                </a>

                <a
                  href="mailto:dani.portmann@portmannconsulting.ch"
                  className="flex items-center gap-4 bg-[#F5F5F7] rounded-2xl p-5 hover:bg-[#4854A4] hover:text-white transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#4854A4]/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Mail className="w-5 h-5 text-[#4854A4] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm group-hover:text-white">E-Mail</p>
                    <p className="text-gray-500 text-sm group-hover:text-white/80">dani.portmann@portmannconsulting.ch</p>
                  </div>
                </a>

                <Link
                  to="/immobilienbewertung"
                  className="flex items-center gap-4 bg-[#4854A4] rounded-2xl p-5 text-white group hover:bg-[#3a4390] transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Kostenlose Bewertung</p>
                    <p className="text-white/70 text-sm">Immobilie jetzt bewerten lassen</p>
                  </div>
                  <ArrowRight className="w-5 h-5 ml-auto" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Contact form */}
            <ScrollReveal delay={0.1}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                <h3 className="font-bold text-slate-950 mb-4">Nachricht senden</h3>
                {formSent ? (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Star className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="font-semibold text-slate-950">Nachricht gesendet!</p>
                    <p className="text-sm text-gray-500 mt-2">Wir melden uns schnellstmöglich bei Ihnen.</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setFormSent(true); }} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="Vorname *" required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      <input type="text" placeholder="Nachname *" required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                    </div>
                    <input type="email" placeholder="E-Mail *" required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                    <input type="tel" placeholder="Telefon" className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                    <textarea placeholder="Ihre Nachricht" rows={4} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20 resize-none" />
                    <div className="hidden"><input type="text" name="website" tabIndex={-1} /></div>
                    <button type="submit" className="w-full py-3 bg-[#4854A4] text-white text-sm font-semibold rounded-xl hover:bg-[#3a4390] transition-colors">
                      Nachricht senden
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}