import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Startseite", path: "/" },
  { label: "Immobilien", path: "/immobilien" },
  {
    label: "Dienstleistungen",
    children: [
      { label: "Alle Dienstleistungen", path: "/dienstleistungen" },
      { label: "Haus verkaufen", path: "/haus-verkaufen" },
      { label: "Wohnung verkaufen", path: "/wohnung-verkaufen" },
      { label: "Immobilienkauf", path: "/immobilienkauf" },
      { label: "Liegenschaftsverwaltung", path: "/liegenschaftsverwaltung" },
      { label: "Erbschaft & Immobilien", path: "/erbschaft-immobilien" },
    ],
  },
  {
    label: "Regionen",
    children: [
      { label: "Alle Regionen", path: "/standorte" },
      { label: "Immobilienmakler Aargau", path: "/immobilienmakler-aargau" },
      { label: "Immobilienmakler Freiamt", path: "/immobilienmakler-freiamt" },
      { label: "Muri", path: "/immobilienmakler-muri" },
      { label: "Bremgarten", path: "/immobilienmakler-bremgarten" },
      { label: "Wohlen", path: "/immobilienmakler-wohlen" },
      { label: "Lenzburg", path: "/immobilienmakler-lenzburg" },
      { label: "Aarau", path: "/immobilienmakler-aarau" },
    ],
  },
  { label: "Referenzen", path: "/referenzen" },
  {
    label: "Über uns",
    children: [
      { label: "Team", path: "/team" },
      { label: "Kundenstimmen", path: "/kundenstimmen" },
      { label: "Jobs", path: "/karriere" },
      { label: "Blog", path: "/blog" },
      { label: "FAQ", path: "/faq" },
    ],
  },
  { label: "Kontakt", path: "/kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            src="https://media.base44.com/images/public/6a4220ce7f732d60757d01bc/582e4e6b0_portmannconsulting_logo.svg"
            alt="Portmann Consulting"
            className="h-9 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(item.label)}
                onMouseLeave={() => setDropdownOpen(null)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-[#4854A4] transition-colors">
                  {item.label}
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <AnimatePresence>
                  {dropdownOpen === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            location.pathname === child.path
                              ? "text-[#4854A4] bg-blue-50"
                              : "text-slate-700 hover:text-[#4854A4] hover:bg-gray-50"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-[#4854A4]"
                    : "text-slate-700 hover:text-[#4854A4]"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+41792815185"
            className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#4854A4] transition-colors"
          >
            <Phone className="w-4 h-4" />
            +41 79 281 51 85
          </a>
          <Link
            to="/immobilienbewertung"
            className="px-5 py-2.5 bg-[#4854A4] text-white text-sm font-semibold rounded-full hover:bg-[#3a4390] transition-all hover:shadow-lg hover:shadow-blue-200"
          >
            Kostenlose Bewertung
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-slate-700"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-5 py-6 space-y-1">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <p className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      {item.label}
                    </p>
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-3 py-2.5 text-sm text-slate-700 hover:text-[#4854A4] rounded-lg hover:bg-gray-50"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-3 py-2.5 text-sm font-medium rounded-lg ${
                      location.pathname === item.path
                        ? "text-[#4854A4] bg-blue-50"
                        : "text-slate-700 hover:text-[#4854A4] hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <a
                  href="tel:+41792815185"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700"
                >
                  <Phone className="w-4 h-4" /> +41 79 281 51 85
                </a>
                <Link
                  to="/immobilienbewertung"
                  className="block text-center px-5 py-3 bg-[#4854A4] text-white text-sm font-semibold rounded-full"
                >
                  Kostenlose Bewertung
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}