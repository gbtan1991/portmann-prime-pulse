import React, { useState } from "react";
import { CheckCircle, ArrowRight, ArrowLeft, Home, Building } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const STEPS = ["Standort", "Immobilie", "Kontakt", "Fertig"];

export default function Immobilienbewertung() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    objectType: "Einfamilienhaus",
    plz: "", ort: "", strasse: "",
    grundstueck: "", wohnflaeche: "", zimmer: "", badezimmer: "", baujahr: "",
    anrede: "Herr", vorname: "", nachname: "", email: "", telefon: "",
    grund: "Verkaufen",
  });

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const next = () => setStep((s) => Math.min(s + 1, 3));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const submit = (e) => { e.preventDefault(); next(); };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-5">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Immobilienbewertung</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">
              Bewerten Sie jetzt kostenlos Ihre Immobilie
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              Entdecken Sie unser Online-Bewertungstool für eine schnelle und unkomplizierte Marktpreis-Einschätzung – völlig gratis.
            </p>
          </div>
        </ScrollReveal>

        {/* Progress */}
        <ScrollReveal delay={0.1}>
          <div className="flex items-center justify-center gap-2 mb-12">
            {STEPS.map((s, i) => (
              <React.Fragment key={i}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  i <= step ? "bg-[#4854A4] text-white" : "bg-gray-200 text-gray-500"
                }`}>
                  {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`w-12 h-0.5 ${i < step ? "bg-[#4854A4]" : "bg-gray-200"}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8">
            {step === 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-slate-950">Wo befindet sich Ihre Immobilie?</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">PLZ *</label>
                    <input type="text" value={form.plz} onChange={(e) => update("plz", e.target.value)} required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Ort *</label>
                    <input type="text" value={form.ort} onChange={(e) => update("ort", e.target.value)} required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Strasse</label>
                  <input type="text" value={form.strasse} onChange={(e) => update("strasse", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                </div>
                <div className="flex justify-end">
                  <button onClick={next} className="flex items-center gap-2 px-8 py-3 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-colors text-sm">
                    Weiter <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-slate-950">Informationen zu Ihrer Immobilie</h2>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-3">Objektart</label>
                  <div className="grid grid-cols-2 gap-4">
                    {["Einfamilienhaus", "Eigentumswohnung"].map((t) => (
                      <button
                        key={t}
                        onClick={() => update("objectType", t)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                          form.objectType === t ? "border-[#4854A4] bg-[#4854A4]/5" : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {t === "Einfamilienhaus" ? <Home className="w-5 h-5 text-[#4854A4]" /> : <Building className="w-5 h-5 text-[#4854A4]" />}
                        <span className="text-sm font-medium">{t}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Grundstücksfläche (m²)</label>
                    <input type="number" value={form.grundstueck} onChange={(e) => update("grundstueck", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Nettowohnfläche (m²)</label>
                    <input type="number" value={form.wohnflaeche} onChange={(e) => update("wohnflaeche", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Zimmer</label>
                    <input type="number" value={form.zimmer} onChange={(e) => update("zimmer", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Badezimmer</label>
                    <input type="number" value={form.badezimmer} onChange={(e) => update("badezimmer", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Baujahr</label>
                    <input type="number" value={form.baujahr} onChange={(e) => update("baujahr", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                </div>
                <div className="flex justify-between">
                  <button onClick={prev} className="flex items-center gap-2 px-6 py-3 text-gray-600 font-medium text-sm hover:text-slate-950 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Zurück
                  </button>
                  <button onClick={next} className="flex items-center gap-2 px-8 py-3 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-colors text-sm">
                    Weiter <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={submit} className="space-y-6">
                <h2 className="text-xl font-bold text-slate-950">Ihre Kontaktdaten</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Anrede</label>
                    <select value={form.anrede} onChange={(e) => update("anrede", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20">
                      <option>Herr</option>
                      <option>Frau</option>
                    </select>
                  </div>
                  <div />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Vorname *</label>
                    <input type="text" required value={form.vorname} onChange={(e) => update("vorname", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Nachname *</label>
                    <input type="text" required value={form.nachname} onChange={(e) => update("nachname", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">E-Mail *</label>
                    <input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Telefon</label>
                    <input type="tel" value={form.telefon} onChange={(e) => update("telefon", e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-3">Bewertungsgrund</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {["Verkaufen", "Kaufen", "Finanzieren", "Andere"].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => update("grund", g)}
                        className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          form.grund === g ? "bg-[#4854A4] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="hidden"><input type="text" name="fax_number" tabIndex={-1} /></div>
                <div className="flex justify-between">
                  <button type="button" onClick={prev} className="flex items-center gap-2 px-6 py-3 text-gray-600 font-medium text-sm hover:text-slate-950 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Zurück
                  </button>
                  <button type="submit" className="flex items-center gap-2 px-8 py-3 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-colors text-sm">
                    Bewertung anfordern <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-slate-950 mb-2">Vielen Dank!</h2>
                <p className="text-gray-600 max-w-md mx-auto mb-6">
                  Ihre Bewertungsanfrage wurde erfolgreich übermittelt. Wir melden uns innerhalb von 24 Stunden bei Ihnen mit einer detaillierten Einschätzung.
                </p>
                <a href="tel:+41792815185" className="inline-flex items-center gap-2 text-[#4854A4] font-semibold text-sm">
                  Oder rufen Sie uns direkt an: +41 79 281 51 85
                </a>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Info Section */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-950 mb-4">Kostenlose Online-Bewertung Ihrer Immobilie</h2>
            <div className="prose prose-sm max-w-none text-gray-600">
              <p>
                Entdecken Sie unser Online-Bewertungstool für Immobilien, das Ihnen eine schnelle und unkomplizierte Marktpreis-Einschätzung bietet. Möchten Sie den Wert Ihrer Immobilie bewerten lassen, ohne dabei Zeit und Geld zu verlieren? Unser Tool ermöglicht Ihnen genau das.
              </p>
              <p>
                Die Gratis-Bewertung Ihrer Immobilie basiert auf aktuellen Marktdaten und berücksichtigt alle relevanten Faktoren wie Lage, Grösse und Zustand Ihres Eigentums. Unser Tool ist einfach zu bedienen und liefert Ihnen innerhalb kürzester Zeit eine realistische Einschätzung des Marktpreises.
              </p>
              <p>
                Egal, ob Sie überlegen, Ihre Immobilie zu verkaufen, oder einfach nur neugierig auf den aktuellen Marktwert sind – unser Online-Bewertungstool ist der ideale erste Schritt.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}