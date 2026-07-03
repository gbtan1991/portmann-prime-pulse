import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Star, X, CheckCircle, Phone, Mail, ExternalLink } from "lucide-react";

const GOOGLE_REVIEW_URL = "https://www.google.com/maps/place/Portmann+Consulting+GmbH/@47.3421428,8.3945486,17z/data=!3m1!4b1!4m6!3m5!1s0x47900f896e7504c7:0x4a9d416ef7237f5c!8m2!3d47.3421428!4d8.3945486!16s%2Fg%2F11twjqkzgn?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D";

function GoogleLogo({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

const LABELS = {
  1: { text: "Sehr unzufrieden", color: "text-red-500" },
  2: { text: "Unzufrieden", color: "text-orange-500" },
  3: { text: "Neutral", color: "text-yellow-600" },
  4: { text: "Zufrieden", color: "text-green-500" },
  5: { text: "Sehr zufrieden", color: "text-green-600" },
};

// Positive review modal for ratings 4-5
function GoogleReviewModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 md:p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
          </div>
        </div>
        <h3 className="text-lg font-extrabold text-slate-950 mb-2">Vielen Dank für Ihr Feedback!</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          Wir freuen uns sehr, dass Sie zufrieden sind. Würden Sie Ihre Erfahrung auch auf Google teilen? Das hilft anderen Kunden, die richtige Entscheidung zu treffen.
        </p>
        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="flex items-center justify-center gap-2 w-full py-4 bg-[#4285F4] text-white font-bold rounded-full hover:bg-[#3367d6] transition-colors text-sm mb-3"
        >
          <GoogleLogo size={18} />
          Jetzt auf Google bewerten
        </a>
        <button onClick={onClose} className="text-xs text-gray-400 hover:text-gray-600">Nein danke</button>
      </div>
    </div>
  );
}

// Internal feedback modal for ratings 1-3
function FeedbackModal({ rating, onClose }) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => setSent(true);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {sent ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-[#4854A4]" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-950 mb-2">Danke für Ihr Feedback!</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Wir nehmen Ihr Anliegen ernst und werden uns darum kümmern. Bei Bedarf können Sie uns direkt kontaktieren.
            </p>
            <div className="space-y-2">
              <a
                href="tel:+41792815185"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#4854A4] text-white font-semibold rounded-full text-sm hover:bg-[#3a4390] transition-colors"
              >
                <Phone className="w-4 h-4" /> +41 79 281 51 85
              </a>
              <a
                href="mailto:dani.portmann@portmannconsulting.ch"
                className="flex items-center justify-center gap-2 w-full py-3 border border-gray-200 text-gray-700 font-semibold rounded-full text-sm hover:border-[#4854A4]/30 transition-colors"
              >
                <Mail className="w-4 h-4" /> E-Mail senden
              </a>
            </div>
            <button onClick={onClose} className="mt-4 text-xs text-gray-400 hover:text-gray-600">Schliessen</button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="font-extrabold text-slate-950 text-lg">Ihr Feedback</h3>
                <p className={`text-sm font-semibold mt-0.5 ${LABELS[rating]?.color}`}>{LABELS[rating]?.text}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 mt-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-1 mb-5">
              {[1,2,3,4,5].map(s => (
                <Star key={s} className={`w-6 h-6 ${s <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}`} />
              ))}
            </div>
            <p className="text-sm text-gray-500 mb-3">Was können wir verbessern? (optional)</p>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder="Ihre Rückmeldung..."
              className="w-full px-4 py-3 bg-[#F5F5F7] rounded-xl text-sm border-0 outline-none focus:ring-2 focus:ring-[#4854A4]/20 resize-none mb-4"
            />
            <button
              onClick={handleSend}
              className="w-full py-3.5 bg-[#4854A4] text-white font-bold rounded-full hover:bg-[#3a4390] transition-colors text-sm"
            >
              Feedback absenden
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Feedback() {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const display = hovered || selected;

  const handleSelect = (star) => {
    setSelected(star);
    if (star >= 4) {
      setShowGoogleModal(true);
    } else {
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setShowGoogleModal(false);
    setSelected(0);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-lg mx-auto px-4 sm:px-5">

        {/* Breadcrumb */}
        <nav className="mb-8 text-xs text-gray-400">
          <Link to="/" className="hover:text-[#4854A4]">Home</Link>
          <span className="mx-2">›</span>
          <Link to="/bewertungen" className="hover:text-[#4854A4]">Bewertungen</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-600">Feedback</span>
        </nav>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-8 md:p-10 text-center">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-950 mb-2">
            Wie war Ihre Erfahrung?
          </h1>
          <p className="text-gray-500 text-sm mb-10">
            Ihr Feedback ist uns wichtig – helfen Sie uns, noch besser zu werden.
          </p>

          {/* Stars */}
          <div className="flex gap-3 justify-center mb-5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleSelect(star)}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
                className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                aria-label={`${star} Sterne`}
              >
                <Star
                  className={`w-14 h-14 sm:w-16 sm:h-16 transition-colors ${
                    star <= display
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-200 fill-gray-200"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Label */}
          <div className="h-6 mb-8">
            {display > 0 && (
              <p className={`font-semibold text-sm ${LABELS[display]?.color}`}>
                {LABELS[display]?.text}
              </p>
            )}
          </div>


        </div>

        <p className="text-center text-xs text-gray-400 mt-5">
          Ihr Feedback wird vertraulich behandelt.
        </p>
      </div>

      {/* Google Review Modal (4-5 stars) */}
      {showGoogleModal && <GoogleReviewModal onClose={handleCloseModal} />}

      {/* Internal Feedback Modal (1-3 stars) */}
      {showModal && <FeedbackModal rating={selected} onClose={handleCloseModal} />}
    </div>
  );
}