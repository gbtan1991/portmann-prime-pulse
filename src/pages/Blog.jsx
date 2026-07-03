import React from "react";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { BLOG_POSTS } from "@/lib/data";

export default function Blog() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Ratgeber</p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4">
              Ratgeber Immobilien
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Bleiben Sie auf dem Laufenden: Alle Themen rund um unseren Immobilien Ratgeber.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-500">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-medium text-[#4854A4] bg-[#4854A4]/10 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400">{post.date}</span>
                  </div>
                  <h3 className="font-bold text-slate-950 mb-3 group-hover:text-[#4854A4] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-sm text-[#4854A4] font-medium group-hover:gap-2 transition-all">
                    Mehr lesen <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}