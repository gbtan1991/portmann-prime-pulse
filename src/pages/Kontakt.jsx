import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GoogleReviewWidget from "@/components/GoogleReviewWidget";

export default function Kontakt() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Kontakt</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">Haben Sie Fragen?</h1>
            <p className="text-gray-600 max-w-2xl">Bei Fragen beraten wir Sie gerne. Kontaktieren Sie uns telefonisch, per E-Mail oder über das Formular.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mb-10">
            <GoogleReviewWidget maxReviews={3} />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="space-y-8">
                <div>
                  <h3 className="font-bold text-slate-950 mb-4">Kontaktdaten</h3>
                  <div className="space-y-4">
                    <a href="tel:+41792815185" className="flex items-center gap-3 text-gray-600 hover:text-[#4854A4] transition-colors">
                      <div className="w-10 h-10 bg-[#4854A4]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-[#4854A4]" />
                      </div>
                      <span className="text-sm">+41 79 281 51 85</span>
                    </a>
                    <a href="mailto:dani.portmann@portmannconsulting.ch" className="flex items-center gap-3 text-gray-600 hover:text-[#4854A4] transition-colors">
                      <div className="w-10 h-10 bg-[#4854A4]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-[#4854A4]" />
                      </div>
                      <span className="text-sm">dani.portmann@portmannconsulting.ch</span>
                    </a>
                    <div className="flex items-start gap-3 text-gray-600">
                      <div className="w-10 h-10 bg-[#4854A4]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-[#4854A4]" />
                      </div>
                      <div className="text-sm">
                        <p className="font-semibold text-slate-950">Portmann Consulting GmbH</p>
                        <p>Juchächerstrasse 11</p>
                        <p>8966 Oberwil-Lieli</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-950 mb-3">Schnellkontakt</h3>
                  <a
                    href="https://wa.me/41792815185"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white text-sm font-semibold rounded-full hover:bg-green-600 transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp Nachricht senden
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={0.1}>
              <div className="bg-[#F5F5F7] rounded-2xl p-8">
                {sent ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-950 mb-2">Nachricht gesendet!</h3>
                    <p className="text-gray-600">Vielen Dank. Wir melden uns schnellstmöglich bei Ihnen.</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">Anrede</label>
                        <select className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20">
                          <option>Herr</option>
                          <option>Frau</option>
                        </select>
                      </div>
                      <div />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">Vorname *</label>
                        <input type="text" required className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">Nachname *</label>
                        <input type="text" required className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">E-Mail *</label>
                        <input type="email" required className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">Telefon</label>
                        <input type="tel" className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Strasse</label>
                      <input type="text" className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">PLZ</label>
                        <input type="text" className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">Ort</label>
                        <input type="text" className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Nachricht</label>
                      <textarea rows={4} className="w-full px-4 py-3 bg-white rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20 resize-none" />
                    </div>
                    {/* Honeypot */}
                    <div className="hidden"><input type="text" name="company_website" tabIndex={-1} /></div>
                    <button type="submit" className="w-full py-3.5 bg-[#4854A4] text-white font-semibold rounded-xl hover:bg-[#3a4390] transition-colors text-sm">
                      Nachricht senden
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}