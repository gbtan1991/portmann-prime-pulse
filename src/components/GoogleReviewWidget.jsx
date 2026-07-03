import React from "react";
import { Link } from "react-router-dom";
import { Star, ExternalLink } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/lib/data";

const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Portmann+Consulting+GmbH/@47.3421428,8.3945486,17z/data=!3m1!4b1!4m6!3m5!1s0x47900f896e7504c7:0x4a9d416ef7237f5c!8m2!3d47.3421428!4d8.3945486!16s%2Fg%2F11twjqkzgn?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D";
const GOOGLE_REVIEW_URL = "https://g.page/r/CVd_I_duQZ1KEB0/review";

// Google G logo SVG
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

function StarRating({ rating = 5, size = "sm" }) {
  const sizeClass = size === "sm" ? "w-4 h-4" : size === "lg" ? "w-6 h-6" : "w-5 h-5";
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${sizeClass} text-yellow-400 fill-yellow-400`} />
      ))}
    </div>
  );
}

// Compact badge — for sidebar/agent cards
export function GoogleRatingBadge() {
  return (
    <a
      href={GOOGLE_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-3 py-2 shadow-sm hover:shadow-md transition-shadow"
    >
      <GoogleLogo size={18} />
      <div className="flex items-center gap-1.5">
        <StarRating rating={5} size="sm" />
        <span className="font-bold text-slate-950 text-sm">5.0</span>
        <span className="text-gray-400 text-xs">(17)</span>
      </div>
    </a>
  );
}

// Full widget — carousel of reviews + header + CTAs
export default function GoogleReviewWidget({ maxReviews = 3, showAllLink = true, dark = false }) {
  const reviews = GOOGLE_REVIEWS.slice(0, maxReviews);

  const bg = dark ? "bg-slate-900 border-white/10" : "bg-white border-gray-100";
  const cardBg = dark ? "bg-white/5 border-white/10" : "bg-[#F5F5F7] border-transparent";
  const textPrimary = dark ? "text-white" : "text-slate-950";
  const textSecondary = dark ? "text-gray-400" : "text-gray-500";
  const textBody = dark ? "text-gray-300" : "text-gray-600";

  return (
    <div className={`rounded-2xl border p-6 md:p-8 ${bg}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <GoogleLogo size={28} />
          <div>
            <p className={`font-bold text-sm ${textPrimary}`}>Google Bewertungen</p>
            <div className="flex items-center gap-2 mt-0.5">
              <StarRating rating={5} size="sm" />
              <span className={`text-sm font-semibold ${textPrimary}`}>5.0</span>
              <span className={`text-xs ${textSecondary}`}>· 17 Rezensionen</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4854A4] bg-[#4854A4]/10 px-3 py-1.5 rounded-full hover:bg-[#4854A4] hover:text-white transition-all"
          >
            <ExternalLink className="w-3 h-3" />
            Google Profil
          </a>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#4285F4] px-3 py-1.5 rounded-full hover:bg-[#3367d6] transition-all"
          >
            <Star className="w-3 h-3 fill-current" />
            Bewertung abgeben
          </a>
        </div>
      </div>

      {/* Review Cards */}
      <div className="grid sm:grid-cols-3 gap-3 md:gap-4 mb-5">
        {reviews.map((review, i) => (
          <div key={i} className={`rounded-xl border p-4 ${cardBg}`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-[#4854A4] flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">{review.name.charAt(0)}</span>
              </div>
              <div className="min-w-0">
                <p className={`font-semibold text-xs truncate ${textPrimary}`}>{review.name}</p>
                <p className={`text-xs ${textSecondary}`}>{review.time}</p>
              </div>
            </div>
            <StarRating rating={5} size="sm" />
            <p className={`text-xs leading-relaxed mt-2 line-clamp-3 ${textBody}`}>"{review.text}"</p>
          </div>
        ))}
      </div>

      {/* Footer link */}
      {showAllLink && (
        <div className="text-center">
          <Link
            to="/bewertungen"
            className={`text-xs font-semibold underline underline-offset-2 hover:no-underline ${textSecondary}`}
          >
            Alle 17 Bewertungen lesen →
          </Link>
        </div>
      )}
    </div>
  );
}