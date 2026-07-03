import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PROPERTIES } from "@/lib/data";

const CATEGORIES = ["Alle", "Attikawohnung", "Bauland", "Einfamilienhaus", "Doppeleinfamilienhaus", "Reihenhaus", "Wohnung"];
const TYPES = ["Alle", "Kaufen", "Mieten"];

export default function Immobilien() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Alle");
  const [type, setType] = useState("Alle");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "Alle" || p.category === category;
      const matchType = type === "Alle" || p.type === type;
      return matchSearch && matchCategory && matchType;
    });
  }, [search, category, type]);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Immobilien</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">
              Unser aktuelles Immobilienangebot
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Hier finden Sie alle unsere verfügbaren Objekte. Nutzen Sie die Filter, um das passende Objekt zu finden.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Bar */}
        <ScrollReveal delay={0.1}>
          <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md rounded-2xl shadow-sm border border-gray-100 p-4 mb-10">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Suche nach Ort, Titel..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-[#4854A4]/20 focus:bg-white transition-all outline-none"
                />
              </div>
              <div className="flex gap-3 flex-wrap">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                      type === t
                        ? "bg-[#4854A4] text-white"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {t}
                  </button>
                ))}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-gray-50 text-gray-700 hover:bg-gray-100 transition-all lg:hidden"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filter
                </button>
              </div>
            </div>
            <div className={`${showFilters ? "flex" : "hidden lg:flex"} flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100`}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    category === c
                      ? "bg-slate-950 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {c}
                </button>
              ))}
              {(category !== "Alle" || search) && (
                <button
                  onClick={() => { setCategory("Alle"); setSearch(""); setType("Alle"); }}
                  className="flex items-center gap-1 px-4 py-2 rounded-full text-xs font-medium text-[#4854A4] bg-orange-50 hover:bg-orange-100 transition-all"
                >
                  <X className="w-3 h-3" /> Zurücksetzen
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Results */}
        <p className="text-sm text-gray-500 mb-6">{filtered.length} Objekt{filtered.length !== 1 ? "e" : ""} gefunden</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">Keine Immobilien gefunden.</p>
            <button onClick={() => { setCategory("Alle"); setSearch(""); setType("Alle"); }} className="text-[#4854A4] font-semibold text-sm">
              Filter zurücksetzen
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((prop, i) => (
              <ScrollReveal key={prop.id} delay={i * 0.05}>
                <Link to={`/immobilien/${prop.id}`} className="group block">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-5">
                    <img
                      src={prop.image}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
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
                    <span className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-slate-950 text-xs font-medium rounded-full">
                      {prop.category}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">{prop.location}</p>
                    <h3 className="font-bold text-slate-950 mb-2 line-clamp-2 group-hover:text-[#4854A4] transition-colors leading-snug">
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
        )}
      </div>
    </div>
  );
}