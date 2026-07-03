import React from "react";
import { Star, Layers, Sun, Train, Euro, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

// Parses the structured markdown description into typed sections
function parseSections(description) {
  if (!description) return [];
  const lines = description.split("\n");
  const sections = [];
  let current = null;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) sections.push(current);
      current = { title: line.replace("## ", "").trim(), subsections: [], bullets: [], text: [] };
    } else if (line.startsWith("### ") && current) {
      current.subsections.push({ title: line.replace("### ", "").trim(), text: [] });
    } else if (line.startsWith("- ") && current) {
      current.bullets.push(line.replace(/^-\s+/, "").trim());
    } else if (line.trim() && current) {
      if (current.subsections.length > 0) {
        current.subsections[current.subsections.length - 1].text.push(line.trim());
      } else {
        current.text.push(line.trim());
      }
    }
  }
  if (current) sections.push(current);
  return sections;
}

const SECTION_ICONS = {
  "Highlights": Star,
  "Ausstattung": Layers,
  "Ausstattung & Material": Layers,
  "Ausrichtung": Sun,
  "Lage": Train,
  "Lage & Erreichbarkeit": Train,
  "Kaufoptionen": Euro,
};

function getIcon(title) {
  for (const [key, Icon] of Object.entries(SECTION_ICONS)) {
    if (title.toLowerCase().includes(key.toLowerCase())) return Icon;
  }
  return Star;
}

export default function PropertyDescription({ property }) {
  // If no structured description, fall back to plain text
  if (!property.description) return null;

  const sections = parseSections(property.description);

  if (sections.length === 0) {
    return (
      <ScrollReveal delay={0.15}>
        <div className="mb-10 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
          {property.description}
        </div>
      </ScrollReveal>
    );
  }

  return (
    <div className="mb-10 space-y-6">
      {sections.map((section, i) => {
        const Icon = getIcon(section.title);
        const isHighlights = section.title.toLowerCase().includes("highlight");
        const isPricing = section.title.toLowerCase().includes("kauf");

        return (
          <ScrollReveal key={i} delay={0.1 + i * 0.05}>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              {/* Section Header */}
              <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-[#F5F5F7]">
                <div className="w-8 h-8 bg-[#4854A4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#4854A4]" />
                </div>
                <h2 className="font-bold text-slate-950">{section.title}</h2>
              </div>

              <div className="px-6 py-5">
                {/* Intro text */}
                {section.text.length > 0 && (
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{section.text.join(" ")}</p>
                )}

                {/* Bullet points — highlights style */}
                {isHighlights && section.bullets.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {section.bullets.map((b, bi) => (
                      <div key={bi} className="flex items-start gap-2.5 bg-[#F5F5F7] rounded-xl px-4 py-3">
                        <CheckCircle className="w-4 h-4 text-[#4854A4] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: b.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                      </div>
                    ))}
                  </div>
                )}

                {/* Lage bullets */}
                {!isHighlights && !isPricing && section.bullets.length > 0 && (
                  <ul className="space-y-2">
                    {section.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4854A4] flex-shrink-0" />
                        <span dangerouslySetInnerHTML={{ __html: b.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                      </li>
                    ))}
                  </ul>
                )}

                {/* Pricing table */}
                {isPricing && section.bullets.length > 0 && (
                  <div className="space-y-2">
                    {section.bullets.map((b, bi) => {
                      const parts = b.split("—");
                      const label = parts[0]?.replace(/\*\*/g, "").trim();
                      const price = parts[1]?.trim();
                      return (
                        <div key={bi} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                          <span className="text-sm text-gray-700">{label}</span>
                          {price && <span className="font-bold text-[#4854A4] text-sm">{price}</span>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Subsections */}
                {section.subsections.length > 0 && (
                  <div className="space-y-4 mt-2">
                    {section.subsections.map((sub, si) => (
                      <div key={si}>
                        <h3 className="font-semibold text-slate-950 text-sm mb-1">{sub.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{sub.text.join(" ")}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}