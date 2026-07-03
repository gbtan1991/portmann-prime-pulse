import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const YOUTUBE_VIDEOS = [
  { id: "31dDLrLHOfM", title: "Tippgeber Bonus bei Portmann Consulting" },
  { id: "LeGQ3M0zkiA", title: "Portmann Consulting" },
  { id: "C-Nq7mk6f0I", title: "NetWorking Talk – Interview mit Dani Portmann" },
];

export default function Videos() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[#f04d23] font-semibold text-sm uppercase tracking-widest mb-4">Videos</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">Videos</h1>
            <p className="text-gray-600 max-w-2xl">
              Sehen Sie sich unsere neuesten Videos an und erfahren Sie mehr über Portmann Consulting.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {YOUTUBE_VIDEOS.map((video, i) => (
            <ScrollReveal key={video.id} delay={i * 0.1}>
              <div className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-950 text-sm">{video.title}</h3>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}