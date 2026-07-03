import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Impressum() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-5">
        <ScrollReveal>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 mb-8">Impressum</h1>
          <div className="prose prose-sm max-w-none text-gray-600">
            <p><strong>Portmann Consulting GmbH</strong></p>
            <p>Juchächerstrasse 11<br />8966 Oberwil-Lieli<br />Schweiz</p>
            <p>Tel <a href="tel:+41792815185" className="text-[#4854A4]">+41 79 281 51 85</a><br />
            <a href="mailto:dani.portmann@portmannconsulting.ch" className="text-[#4854A4]">dani.portmann@portmannconsulting.ch</a></p>
            <p><a href="https://portmannconsulting.ch" className="text-[#4854A4]">https://portmannconsulting.ch</a></p>
            <p>UID: CHE-197.694.085</p>
            <hr />
            <h2>Haftungsausschluss</h2>
            <p>Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen. Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen entstanden sind, werden grundsätzlich ausgeschlossen.</p>
            <h2>Urheberrechte</h2>
            <p>Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich der Portmann Consulting GmbH oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.</p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}