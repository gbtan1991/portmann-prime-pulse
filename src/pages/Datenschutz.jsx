import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Datenschutz() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-5">
        <ScrollReveal>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 mb-8">Datenschutzerklärung</h1>
          <div className="prose prose-sm max-w-none text-gray-600">
            <p>Die nachfolgende Datenschutzerklärung gilt für die Nutzung dieser Website. Eine Nutzung unserer Website ist grundsätzlich ohne jede Angabe von Personendaten möglich.</p>
            <p>Diese Webseite unterliegt dem <a href="https://www.fedlex.admin.ch/eli/oc/2022/491/de" target="_blank" rel="noopener noreferrer" className="text-[#4854A4]">Bundesgesetz über den Datenschutz (DSG)</a> und berücksichtigt die zentralen Punkte der <a href="https://www.gdprexplained.eu/de/" target="_blank" rel="noopener noreferrer" className="text-[#4854A4]">Datenschutz-Grundverordnung (DSGVO)</a> der Europäischen Union (EU).</p>
            <p>Im Rahmen der geltenden Datenschutzgesetze und technischen Möglichkeiten sind wir um die Sicherheit Ihrer Daten bemüht. Ihre Personendaten werden bei uns in der Regel verschlüsselt übertragen. Wir benutzen das Codierungssystem SSL (Secure Socket Layer).</p>

            <h2>Bearbeitung von Personendaten</h2>
            <p><strong>Personendaten</strong> sind alle Informationen, die sich auf eine bestimmte oder bestimmbare Person beziehen. Die von Ihnen eingegebenen Personendaten werden ausschliesslich für die interne Verwendung beim für die Bearbeitung Verantwortlichen und für eigene Zwecke erhoben und gespeichert. Wo immer möglich, werden die Daten anonymisiert.</p>

            <h2>Anfrageformulare</h2>
            <p>Wenn Sie sich für ein bestimmtes Immobilienangebot interessieren, können Sie per Formular eine Anfrage stellen. Ihre Daten können in der Software eines Drittanbieters manuell erfasst oder per Schnittstelle importiert werden. Sie haben jederzeit die Möglichkeit, sich von dieser Dienstleistung abzumelden.</p>

            <h2>Cookies</h2>
            <p>In bestimmten Fällen können wir Cookies einsetzen. Sie können die Setzung von Cookies jederzeit über eine entsprechende Einstellung im von Ihnen genutzten Internetbrowser verhindern.</p>

            <h2>Google Analytics</h2>
            <p>Diese Webseite kann Google Analytics verwenden, einen Webanalysedienst der Google LLC. Google Analytics verwendet Cookies, die eine Analyse der Benutzung der Webseite durch Sie ermöglichen.</p>

            <h2>Google Maps</h2>
            <p>Wir nutzen eine Schnittstelle zu geospezifischen Daten von Google, um ortsbasierte Informationen zu visualisieren. Hierbei werden von Google Daten über die Nutzung der Maps-Funktionen durch Besucher der Webseite erhoben.</p>

            <h2>Ihre Rechte</h2>
            <p>Sie haben jederzeit das Recht, über die bei uns gespeicherten Daten Auskunft zu erhalten. Sie haben ausserdem das Recht, auf die Berichtigung oder Löschung Ihrer Daten, auf die Einschränkung der Bearbeitung, auf Widerspruch gegen die Bearbeitung sowie auf Herausgabe bestimmter Personendaten zum Zweck der Übertragung an eine andere Stelle.</p>

            <h2>Verantwortliche Stelle</h2>
            <p><strong>Portmann Consulting GmbH</strong><br />Juchächerstrasse 11<br />8966 Oberwil-Lieli<br />Schweiz</p>
            <p><a href="mailto:dani.portmann@portmannconsulting.ch" className="text-[#4854A4]">dani.portmann@portmannconsulting.ch</a></p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}