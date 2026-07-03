import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Bed, Bath, Maximize, Calendar, Building, Phone, Mail, ChevronLeft, ChevronRight, X, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PropertyDescription from "@/components/PropertyDescription";
import { PROPERTIES } from "@/lib/data";

export default function ImmobilienDetail() {
  const { id } = useParams();
  const property = PROPERTIES.find((p) => p.id === id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  if (!property) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-bold text-slate-950 mb-4">Immobilie nicht gefunden</h1>
        <Link to="/immobilien" className="text-[#4854A4] font-semibold">Zurück zur Übersicht</Link>
      </div>
    );
  }

  const allImages = property.images?.length > 0 ? property.images : [property.image];

  const openLightbox = (index) => { setCurrentImage(index); setLightboxOpen(true); };
  const closeLightbox = () => setLightboxOpen(false);
  const nextImage = () => setCurrentImage((prev) => (prev + 1) % allImages.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + allImages.length) % allImages.length);

  const specs = [
    { label: "Zimmer", value: property.rooms, icon: Bed },
    { label: "Wohnfläche", value: property.area ? `${property.area} m²` : null, icon: Maximize },
    { label: "Badezimmer", value: property.bathrooms, icon: Bath },
    { label: "Baujahr", value: property.yearBuilt, icon: Calendar },
    { label: "Etage", value: property.floor, icon: Building },
    { label: "Terrasse", value: property.terraceArea ? `${property.terraceArea} m²` : null, icon: Maximize },
  ].filter(s => s.value);

  return (
    <div className="pt-24 pb-20">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 sm:px-5 mb-4 md:mb-6">
        <Link to="/immobilien" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#4854A4] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Zurück zur Übersicht
        </Link>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-5 mb-8 md:mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 md:gap-3 rounded-xl md:rounded-2xl overflow-hidden">
          {/* Main slot: video if available, otherwise first image */}
          <div className="lg:col-span-2 aspect-[16/9] md:aspect-[16/10]">
            {property.videoUrl ? (
              <iframe
                src={`https://streamable.com/e/${property.videoUrl.split('/').pop()}`}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                allow="autoplay"
                className="w-full h-full"
              />
            ) : (
              <div className="cursor-pointer w-full h-full" onClick={() => openLightbox(0)}>
                <img src={allImages[0]} alt={property.title} className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500" />
              </div>
            )}
          </div>
          {/* Side thumbnails */}
          {allImages.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 md:gap-3">
              {/* First image thumbnail */}
              <div className="aspect-[16/9] md:aspect-[16/10] cursor-pointer relative overflow-hidden" onClick={() => openLightbox(0)}>
                <img src={allImages[0]} alt="" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500" loading="lazy" />
              </div>

              {/* Second slot: 360 tour if available, otherwise second image */}
              {property.virtualTourUrl ? (
                <div
                  className="aspect-[16/9] md:aspect-[16/10] cursor-pointer relative overflow-hidden group"
                  onClick={() => setTourOpen(true)}
                >
                  <img
                    src={allImages[1] || allImages[0]}
                    alt="Virtuelle Tour"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* 360 overlay */}
                  <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center gap-2">
                    <div className="w-14 h-14 rounded-full bg-black/60 border-2 border-white/80 flex items-center justify-center">
                      <span className="text-white font-bold text-sm leading-none">360°</span>
                    </div>
                    <span className="text-white text-xs font-semibold tracking-wide drop-shadow">Virtuelle Tour</span>
                  </div>
                  {allImages.length > 2 && (
                    <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-lg">
                      +{allImages.length - 2} Bilder
                    </div>
                  )}
                </div>
              ) : allImages[1] ? (
                <div className="aspect-[16/9] md:aspect-[16/10] cursor-pointer relative overflow-hidden" onClick={() => openLightbox(1)}>
                  <img src={allImages[1]} alt="" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500" loading="lazy" />
                  {allImages.length > 2 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-white font-bold text-base md:text-lg">+{allImages.length - 2} Bilder</span>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-5">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="mb-8">
                {property.badge && (
                  <span className="inline-block px-3 py-1 bg-[#4854A4]/10 text-[#4854A4] text-xs font-semibold rounded-full mb-4">
                    {property.badge}
                  </span>
                )}
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-950 leading-tight mb-3">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin className="w-4 h-4" />
                  <span>{property.address ? `${property.address}, ` : ""}{property.location}</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Key Facts */}
            {specs.length > 0 && (
              <ScrollReveal delay={0.1}>
                <div className="mb-10">
                  <h2 className="text-lg font-bold text-slate-950 mb-4">Eckdaten</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-3 bg-[#F5F5F7] rounded-xl p-4">
                        <div className="w-9 h-9 bg-[#4854A4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <spec.icon className="w-4 h-4 text-[#4854A4]" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">{spec.label}</p>
                          <p className="font-bold text-slate-950 text-sm">{spec.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Structured Description */}
            <PropertyDescription property={property} />

            {/* Features */}
            {property.features?.length > 0 && (
              <ScrollReveal delay={0.2}>
                <div className="mb-10">
                  <h2 className="text-lg font-bold text-slate-950 mb-4">Ausstattung & Merkmale</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2.5 bg-[#F5F5F7] rounded-xl px-4 py-3 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-[#4854A4] flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 space-y-4 md:space-y-6">
              {/* Price Card */}
              <ScrollReveal delay={0.1}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                  <p className="text-xs text-gray-500 mb-1">Kaufpreis</p>
                  <p className="text-2xl font-extrabold text-[#4854A4] mb-1">{property.price}</p>
                  {property.availableFrom && (
                    <p className="text-sm text-gray-500">Verfügbar ab: {property.availableFrom}</p>
                  )}
                </div>
              </ScrollReveal>

              {/* Agent Card */}
              <ScrollReveal delay={0.15}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src="https://portmannconsulting.ch/wp-content/uploads/sites/13/2025/09/Dani-Portmann_opt.webp"
                      alt="Dani Portmann"
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-slate-950">Dani Portmann</p>
                      <p className="text-xs text-gray-500">Immobilienberater</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <a href="tel:+41792815185" className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#4854A4] transition-colors">
                      <Phone className="w-4 h-4" /> +41 79 281 51 85
                    </a>
                    <a href="mailto:dani.portmann@portmannconsulting.ch" className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#4854A4] transition-colors">
                      <Mail className="w-4 h-4" /> E-Mail senden
                    </a>
                    <a
                      href="https://wa.me/41792815185"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 text-white text-sm font-semibold rounded-xl hover:bg-green-600 transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Inquiry Form */}
              <ScrollReveal delay={0.2}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6">
                  <h3 className="font-bold text-slate-950 mb-4">Anfrage senden</h3>
                  {formSent ? (
                    <div className="text-center py-6">
                      <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
                      <p className="font-semibold text-slate-950">Anfrage gesendet!</p>
                      <p className="text-sm text-gray-500 mt-1">Wir melden uns schnellstmöglich bei Ihnen.</p>
                    </div>
                  ) : (
                    <form onSubmit={(e) => { e.preventDefault(); setFormSent(true); }} className="space-y-3">
                      <input type="text" placeholder="Vorname *" required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      <input type="text" placeholder="Nachname *" required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      <input type="email" placeholder="E-Mail *" required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      <input type="tel" placeholder="Telefon" className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                      <textarea placeholder="Nachricht" rows={3} className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20 resize-none" />
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="besichtigung" className="rounded" />
                        <label htmlFor="besichtigung" className="text-xs text-gray-600">Besichtigung gewünscht</label>
                      </div>
                      {/* Honeypot */}
                      <div className="hidden"><input type="text" name="website" tabIndex={-1} /></div>
                      <button type="submit" className="w-full py-3 bg-[#4854A4] text-white text-sm font-semibold rounded-xl hover:bg-[#3a4390] transition-colors">
                        Anfrage senden
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      {/* Virtual Tour Overlay */}
      {tourOpen && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 bg-black/80">
            <span className="text-white font-semibold text-sm">360° Virtuelle Tour</span>
            <button onClick={() => setTourOpen(false)} className="text-white/70 hover:text-white">
              <X className="w-7 h-7" />
            </button>
          </div>
          <div className="flex-1">
            <iframe
              src={property.virtualTourUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              allow="xr-spatial-tracking; gyroscope; accelerometer"
              className="w-full h-full"
            />
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-6 right-6 text-white/70 hover:text-white z-10">
            <X className="w-8 h-8" />
          </button>
          {allImages.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 text-white/70 hover:text-white z-10">
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 text-white/70 hover:text-white z-10">
                <ChevronRight className="w-10 h-10" />
              </button>
            </>
          )}
          <img
            src={allImages[currentImage]}
            alt=""
            className="max-w-[90vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 text-white/60 text-sm">
            {currentImage + 1} / {allImages.length}
          </p>
        </div>
      )}
    </div>
  );
}