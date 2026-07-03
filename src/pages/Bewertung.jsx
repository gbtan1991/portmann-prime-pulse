import React, { useState } from "react";
import { Star, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Bewertung() {
  const [step, setStep] = useState("rating");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleRating = (stars) => {
    setRating(stars);
    if (stars >= 4) {
      setStep("redirect");
    } else {
      setStep("feedback");
    }
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-2xl mx-auto px-5">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-[#4854A4] font-semibold text-sm uppercase tracking-widest mb-4">Bewertung</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 mb-4">
              Wie war Ihre Erfahrung mit uns?
            </h1>
            <p className="text-gray-600">
              Ihr Feedback ist uns wichtig. Bitte bewerten Sie unsere Dienstleistung.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8">
            {step === "rating" && (
              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-950 mb-6">Bitte bewerten Sie uns</h2>
                <div className="flex justify-center gap-3 mb-8">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      className="transition-transform hover:scale-125"
                    >
                      <Star
                        className={`w-12 h-12 ${
                          star <= (hover || rating)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        } transition-colors`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-500">Klicken Sie auf die Sterne</p>
              </div>
            )}

            {step === "feedback" && !feedbackSent && (
              <div>
                <h2 className="text-xl font-bold text-slate-950 mb-2">Vielen Dank für Ihr Feedback</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Es tut uns leid, dass Sie nicht vollständig zufrieden waren. Bitte teilen Sie uns mit, wie wir uns verbessern können.
                </p>
                <form onSubmit={(e) => { e.preventDefault(); setFeedbackSent(true); }} className="space-y-4">
                  <input type="text" placeholder="Ihr Name" className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  <input type="email" placeholder="E-Mail (optional)" className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20" />
                  <textarea placeholder="Was können wir verbessern?" rows={4} required className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20 resize-none" />
                  <button type="submit" className="w-full py-3 bg-[#4854A4] text-white font-semibold rounded-xl hover:bg-[#3a4390] transition-colors text-sm">
                    Feedback senden
                  </button>
                </form>
              </div>
            )}

            {step === "feedback" && feedbackSent && (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-slate-950 mb-2">Vielen Dank!</h2>
                <p className="text-gray-600">Ihr Feedback wurde an unser Team weitergeleitet. Wir werden uns verbessern.</p>
              </div>
            )}

            {step === "redirect" && (
              <div className="text-center py-8">
                <div className="flex justify-center gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-8 h-8 text-yellow-400 fill-yellow-400" />)}
                </div>
                <h2 className="text-xl font-bold text-slate-950 mb-2">Vielen Dank für Ihre tolle Bewertung!</h2>
                <p className="text-gray-600 mb-6">
                  Wir freuen uns sehr über Ihr positives Feedback. Würden Sie uns auch auf Google bewerten?
                </p>
                <a
                  href="https://search.google.com/local/writereview?placeid=ChIJxwR1bokPkEcRXH8j925BnUo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#4854A4] text-white font-semibold rounded-full hover:bg-[#3a4390] transition-all text-sm"
                >
                  Auf Google bewerten <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}