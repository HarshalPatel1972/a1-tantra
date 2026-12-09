"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { sendNewsletterSignup } from "@/utils/emailjs";
import { trackNewsletter } from "@/lib/gtag";
import { isValidEmail } from "@/lib/validation";

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const hasShownRef = useRef(false);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const closePopup = useCallback(() => {
    setIsVisible(false);
  }, []);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (hasShownRef.current) return;
      try {
        if (localStorage.getItem("hasDownloadedTantraGuide")) {
          hasShownRef.current = true;
          return;
        }
      } catch {
        // Ignore storage read errors
      }
      if (e.clientY <= 0) {
        hasShownRef.current = true;
        setIsVisible(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVisible, closePopup]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await sendNewsletterSignup(email, website);
      if (result.ok) {
        trackNewsletter();
        setIsSubmitted(true);
        localStorage.setItem("hasDownloadedTantraGuide", "true");
      } else {
        setError(result.error || "Unable to send the guide right now. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-intent-title"
      onClick={closePopup}
    >
      <div
        className="bg-[#FFF0DF] p-8 sm:p-12 rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.5)] max-w-lg w-full relative border-2 border-[#D4AF37]/30 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={closePopup}
          className="absolute top-6 right-6 text-[#3F2F27]/50 hover:text-[#3F2F27] transition-colors z-10 cursor-pointer"
          aria-label="Close"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {isSubmitted ? (
          <div className="text-center py-6 animate-fade-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 id="exit-intent-title" className="font-title text-3xl font-black text-[#3F2F27] mb-3">
              Your Journey Begins!
            </h3>
            <p className="text-[#3F2F27]/80 mb-8 font-body">
              I&apos;ve sent a notification to our team. In the meantime, you can access your guide instantly below.
            </p>

            <div className="flex flex-col gap-4">
              <Link
                href="/guides/tantra-starter-guide.pdf"
                target="_blank"
                className="w-full py-5 bg-[#D4AF37] text-black font-black rounded-xl hover:bg-black hover:text-[#D4AF37] transition-colors uppercase tracking-[0.2em] text-sm shadow-xl flex items-center justify-center gap-3 active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Guide Now
              </Link>

              <Link
                href="https://wa.me/919217821866?text=Hi!%20I%20just%20downloaded%20the%20Sacred%20Starter%20Guide.%20I'd%20like%20to%20learn%20more."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 border-2 border-[#25D366] text-[#128C7E] font-bold rounded-xl hover:bg-[#25D366]/5 transition-colors uppercase tracking-widest text-xs flex items-center justify-center gap-2"
              >
                Need help? Chat on WhatsApp
              </Link>

              <button
                onClick={closePopup}
                className="text-[#3F2F27]/60 hover:text-[#3F2F27] text-[10px] uppercase font-bold tracking-widest mt-4 cursor-pointer"
              >
                Close and return to site
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-1.5 bg-[#E44426]/10 text-[#E44426] rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Free Gift Wait!
            </span>
            <h2 id="exit-intent-title" className="font-title text-4xl font-black text-[#3F2F27] mb-4 leading-none">
              Before you go...
            </h2>
            <p className="font-body text-lg text-[#3F2F27] mb-6 leading-relaxed font-medium">
              Get our{" "}
              <span className="text-[#E44426] font-black underline decoration-2 underline-offset-4 decoration-[#E44426]/30">
                Sacred Tantra Starter Guide
              </span>{" "}
              for free and learn how to balance your energy in 10 minutes.
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-800 rounded-xl text-xs font-bold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="relative group">
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full px-6 py-4 rounded-xl border-2 border-[#3F2F27]/30 bg-white/90 focus:bg-white focus:outline-none focus:border-[#D4AF37] transition-colors text-[#3F2F27] placeholder:text-[#3F2F27]/60 font-bold"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-[#1C1614] text-white font-black rounded-xl hover:bg-black transition-colors uppercase tracking-[0.2em] text-xs shadow-2xl active:scale-95 disabled:opacity-50 flex items-center justify-center cursor-pointer"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    PREPARING YOUR GIFT...
                  </span>
                ) : (
                  "Send Me the Guide →"
                )}
              </button>
              <p className="text-[10px] text-center text-[#3F2F27]/60 font-bold uppercase tracking-widest mt-4">
                No spam. Only sacred wisdom.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
