import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const FAQ_SECTIONS = [
  {
    category: "Immobilie verkaufen",
    items: [
      { q: "Was kostet ein Immobilienmakler in der Schweiz?", a: "Die Maklerprovision in der Schweiz beträgt üblicherweise 2–3% des Kaufpreises inkl. MwSt. Bei Portmann Consulting erhalten Sie eine faire, transparente Gebührenstruktur – wir besprechen alles offen im Erstgespräch." },
      { q: "Wie lange dauert ein Immobilienverkauf?", a: "Im Durchschnitt dauert ein Verkauf 3–6 Monate. Mit unserem aktiven Käufernetzwerk können wir diese Zeit oft auf 2–4 Monate verkürzen." },
      { q: "Muss ich beim Verkauf meine Hypothek kündigen?", a: "Nicht zwingend. Hypotheken können oft übertragen werden. Wir koordinieren mit Ihrer Bank für die optimale Lösung." },
      { q: "Wann muss ich Grundstückgewinnsteuer bezahlen?", a: "Die Grundstückgewinnsteuer im Kanton Aargau richtet sich nach der Haltedauer und dem erzielten Gewinn. Wir empfehlen die Beratung durch einen Treuhänder." },
      { q: "Kann ich meine Immobilie auch ohne Makler verkaufen?", a: "Das ist möglich, birgt aber Risiken: Zu hohe oder zu tiefe Preisansetzung, rechtliche Fallen und fehlendes Käufernetzwerk. Mit einem erfahrenen Makler erzielen Sie meist einen besseren Preis." },
      { q: "Was passiert, wenn kein Käufer gefunden wird?", a: "Wir analysieren gemeinsam Strategie und Preis und passen die Vermarktung an – immer mit Ihrem Einverständnis." },
    ],
  },
  {
    category: "Immobilienbewertung",
    items: [
      { q: "Wie wird der Wert einer Immobilie ermittelt?", a: "Der Marktwert wird durch Lage, Zustand, Grösse, Baujahr, Ausstattung und aktuelle Vergleichstransaktionen bestimmt. Portmann Consulting nutzt lokale Marktdaten für präzise Einschätzungen." },
      { q: "Ist Ihre Bewertung wirklich kostenlos?", a: "Ja, unsere Erstbewertung ist vollständig kostenlos und unverbindlich. Keine versteckten Kosten, kein Verkaufsdruck." },
      { q: "Wie lange dauert eine Bewertung?", a: "Nach der Besichtigung erhalten Sie das Ergebnis in der Regel innert 24–48 Stunden." },
      { q: "Unterscheidet sich eine Online-Bewertung von einer Vor-Ort-Bewertung?", a: "Ja, eine Online-Bewertung ist nur ein grober Richtwert. Eine Vor-Ort-Bewertung durch einen Experten ist deutlich präziser." },
    ],
  },
  {
    category: "Immobilienkauf",
    items: [
      { q: "Wie viel Eigenkapital brauche ich für einen Immobilienkauf?", a: "In der Schweiz müssen Sie mindestens 20% des Kaufpreises als Eigenkapital einbringen, davon mindestens 10% aus Nicht-Pensionskassengeldern." },
      { q: "Was ist ein Suchauftrag?", a: "Bei einem Suchauftrag definieren Sie Ihre Wünsche und wir suchen aktiv für Sie – auch nach Objekten, die noch nicht öffentlich inseriert sind." },
      { q: "Welche Nebenkosten entstehen beim Kauf?", a: "Notar- und Grundbuchgebühren (ca. 0.5–1%), Handänderungssteuer (kantonspflichtig), Bankgebühren und allfällige Maklergebühren." },
      { q: "Kann ich auch als Ausländer eine Immobilie in der Schweiz kaufen?", a: "Das ist von Aufenthaltsstatus und Kanton abhängig. Wir beraten Sie gerne zu den Möglichkeiten." },
    ],
  },
  {
    category: "Regionen & Markt",
    items: [
      { q: "Welche Regionen betreuen Sie?", a: "Wir sind im gesamten Kanton Aargau tätig – mit Schwerpunkten in Freiamt, Muri, Bremgarten, Wohlen, Lenzburg, Aarau und Baden. Ausserdem in Zug." },
      { q: "Wie ist die Preisentwicklung im Aargau?", a: "Der Aargauer Immobilienmarkt ist stabil mit leicht steigender Tendenz. Als günstigere Alternative zur Agglomeration Zürich bleibt er attraktiv." },
      { q: "Lohnt sich eine Investition in Immobilien im Aargau?", a: "Ja, der Aargau bietet stabile Renditen, moderate Einstiegspreise und eine hohe Vermietbarkeit – besonders interessant für Anleger." },
      { q: "Was ist der Unterschied zwischen Freiamt und dem Rest des Aargaus?", a: "Das Freiamt ist eine geografische Region im westlichen Aargau, geprägt von Landschaft, Gemeinden und einem eigenständigen regionalen Charakter. Die Preise sind oft etwas tiefer als in der Agglomeration Baden/Aarau." },
    ],
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState({});

  const toggle = (key) => setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">FAQ</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">
              Häufig gestellte Fragen
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Antworten auf die häufigsten Fragen rund um Immobilienverkauf, Bewertung und den Aargauer Immobilienmarkt.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-10">
          {FAQ_SECTIONS.map((section, si) => (
            <ScrollReveal key={si} delay={si * 0.05}>
              <div>
                <h2 className="text-lg font-bold text-slate-950 mb-4 pb-3 border-b border-gray-100">
                  {section.category}
                </h2>
                <div className="space-y-3">
                  {section.items.map((item, ii) => {
                    const key = `${si}-${ii}`;
                    return (
                      <div key={key} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                        <button
                          onClick={() => toggle(key)}
                          className="w-full flex items-center justify-between px-5 py-4 text-left"
                        >
                          <span className="font-semibold text-slate-950 text-sm pr-4">{item.q}</span>
                          <ChevronDown className={`w-5 h-5 text-[#4854A4] flex-shrink-0 transition-transform ${openItems[key] ? "rotate-180" : ""}`} />
                        </button>
                        {openItems[key] && (
                          <div className="px-5 pb-4">
                            <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-16 bg-slate-950 rounded-2xl p-8 text-center text-white">
            <h3 className="text-xl font-bold mb-3">Noch offene Fragen?</h3>
            <p className="text-gray-400 mb-6">Kontaktieren Sie uns – wir beraten Sie persönlich und kostenlos.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/kontakt" className="px-8 py-3 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm">
                Kontaktformular
              </Link>
              <a href="tel:+41792815185" className="px-8 py-3 bg-white text-slate-950 font-semibold rounded-full hover:bg-gray-100 transition-all text-sm">
                +41 79 281 51 85
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}