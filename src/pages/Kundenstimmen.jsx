import React from "react";
import { Star, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { REVIEWS_FULL, GOOGLE_REVIEWS } from "@/lib/data";
import GoogleReviewWidget from "@/components/GoogleReviewWidget";

export default function Kundenstimmen() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Kundenstimmen</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">Das sagen unsere Kunden</h1>
            <div className="flex items-center justify-center gap-2 mb-2">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />)}
            </div>
            <p className="text-gray-500">5.0 basierend auf 17 Google Rezensionen</p>
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              <a href="https://www.google.com/maps/place/Portmann+Consulting+GmbH/data=!4m2!3m1!1s0x0:0x4a9d416ef7237f5c" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#4854A4] border border-[#4854A4]/30 px-4 py-2 rounded-full hover:bg-[#4854A4] hover:text-white transition-all">
                <ExternalLink className="w-3.5 h-3.5" /> Google Profil ansehen
              </a>
              <Link to="/bewertungen" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 border border-gray-200 px-4 py-2 rounded-full hover:bg-gray-100 transition-all">
                Bewertungsseite →
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Google Review Widget */}
        <ScrollReveal>
          <div className="mb-12">
            <GoogleReviewWidget maxReviews={3} />
          </div>
        </ScrollReveal>

        {/* Google Reviews */}
        <div className="mb-20">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-slate-950 mb-8">Google Bewertungen</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.map((review, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 h-full hover:shadow-lg transition-shadow">
                  <div className="flex gap-1 mb-3">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">"{review.text}"</p>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-950 text-sm">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.time}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Written Testimonials */}
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-slate-950 mb-8">Persönliche Referenzen</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-6">
          {REVIEWS_FULL.map((review, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="bg-[#F5F5F7] rounded-2xl p-8 h-full">
                <p className="text-sm text-gray-700 leading-relaxed mb-4 italic">"{review.text}"</p>
                <p className="font-semibold text-slate-950 text-sm">– {review.name}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}