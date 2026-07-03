import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-5 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <img
              src="https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/582e4e6b0_portmannconsulting_logo.svg"
              alt="Portmann Consulting"
              className="h-10 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Ihr zuverlässiger Immobilienberater – spezialisiert auf den Verkauf von Immobilien mit Leidenschaft und langjähriger Erfahrung.
            </p>
            <a
              href="https://www.google.com/maps/place/Portmann+Consulting+GmbH/@47.3421428,8.3945486,17z/data=!3m1!4b1!4m6!3m5!1s0x47900f896e7504c7:0x4a9d416ef7237f5c!8m2!3d47.3421428!4d8.3945486!16s%2Fg%2F11twjqkzgn?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mb-3 group"
            >
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                ))}
              </div>
              <span className="text-sm text-gray-400 group-hover:text-white transition-colors">5.0 – 17 Google Bewertungen</span>
            </a>
            <div className="flex flex-col gap-1">
              <Link to="/bewertungen" className="text-xs text-gray-500 hover:text-white transition-colors">
                → Alle Bewertungen lesen
              </Link>
              <Link to="/feedback" className="text-xs text-gray-500 hover:text-white transition-colors">
                → Bewertung abgeben
              </Link>
            </div>
          </div>

          {/* Dienstleistungen */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-400 mb-5">Dienstleistungen</h4>
            <div className="space-y-3">
              {[
                { label: "Haus verkaufen", path: "/haus-verkaufen" },
                { label: "Wohnung verkaufen", path: "/wohnung-verkaufen" },
                { label: "Immobilienbewertung", path: "/immobilienbewertung" },
                { label: "Immobilienkauf", path: "/immobilienkauf" },
                { label: "Liegenschaftsverwaltung", path: "/liegenschaftsverwaltung" },
                { label: "Erbschaft & Immobilien", path: "/erbschaft-immobilien" },
              ].map(link => (
                <Link key={link.path} to={link.path} className="block text-sm text-gray-400 hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Regionen */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-400 mb-5">Regionen</h4>
            <div className="space-y-3">
              {[
                { label: "Immobilienmakler Aargau", path: "/immobilienmakler-aargau" },
                { label: "Immobilienmakler Freiamt", path: "/immobilienmakler-freiamt" },
                { label: "Muri AG", path: "/immobilienmakler-muri" },
                { label: "Bremgarten", path: "/immobilienmakler-bremgarten" },
                { label: "Wohlen", path: "/immobilienmakler-wohlen" },
                { label: "Lenzburg", path: "/immobilienmakler-lenzburg" },
                { label: "Aarau", path: "/immobilienmakler-aarau" },
                { label: "FAQ", path: "/faq" },
              ].map(link => (
                <Link key={link.path} to={link.path} className="block text-sm text-gray-400 hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-400 mb-5">Kontakt</h4>
            <div className="space-y-4">
              <a href="tel:+41792815185" className="flex items-start gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                +41 79 281 51 85
              </a>
              <a href="mailto:dani.portmann@portmannconsulting.ch" className="flex items-start gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                dani.portmann@portmannconsulting.ch
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Juchächerstrasse 11<br />8966 Oberwil-Lieli</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-16 pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Portmann Consulting GmbH. Alle Rechte vorbehalten. UID: CHE-197.694.085
          </p>
          <div className="flex items-center gap-6">
            <Link to="/impressum" className="text-xs text-gray-500 hover:text-white transition-colors">Impressum</Link>
            <Link to="/datenschutz" className="text-xs text-gray-500 hover:text-white transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}