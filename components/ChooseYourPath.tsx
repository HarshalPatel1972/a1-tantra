"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { TANTRA_PATHS, type TantraPath } from "@/data/tantra-paths";

export default function ChooseYourPath() {
  const [selectedPath, setSelectedPath] = useState<TantraPath | null>(null);

  useEffect(() => {
    if (!selectedPath) {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
      return;
    }

    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPath]);

  return (
    <section id="tantra-paths" className="py-20 bg-cream relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-blue/5 rounded-full blur-[100px] -translate-y-1/2 -ml-40 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-soft-gold/10 rounded-full blur-[100px] -mr-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-accent-red font-nav text-xs font-black uppercase tracking-[0.3em] mb-3">
            Sacred Offerings
          </p>
          <h2 className="font-title text-4xl md:text-5xl font-bold text-deep-brown mb-4 leading-tight">
            The Four Traditional Tantra Services
          </h2>
          <p className="font-body text-deep-brown/60 max-w-xl mx-auto text-base">
            Select the authentic path that resonates with your current spiritual intentions and goals.
          </p>
          <div className="w-20 h-1 bg-accent-red mx-auto mt-6 rounded-full" />
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {TANTRA_PATHS.map((p) => (
            <div
              key={p.slug}
              className="group bg-white dark:bg-surface-card border border-deep-brown/10 dark:border-white/10 hover:border-accent-red/60 dark:hover:border-soft-gold/60 rounded-2xl p-6 shadow-sm hover:shadow-xl flex flex-col justify-between transition-all duration-300 relative overflow-hidden min-h-[420px]"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1.5 z-10"
                style={{ backgroundColor: p.accent }}
              />

              <div>
                <div className="relative -mx-6 -mt-6 mb-5 h-44 overflow-hidden bg-deep-brown/5">
                  <Image
                    src={p.cardImage}
                    alt={p.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-lg bg-[#FFF0DF]/95 flex items-center justify-center text-lg shadow-sm">
                      {p.icon}
                    </span>
                    <span className="text-[10px] font-black tracking-widest text-white uppercase bg-black/55 backdrop-blur-xs border border-white/25 px-2.5 py-1 rounded">
                      {p.subtitle}
                    </span>
                  </div>
                </div>

                <h3 className="font-title text-xl font-bold text-deep-brown dark:text-white mb-2">
                  {p.title}
                </h3>
                <p className="font-body text-xs text-deep-brown/70 dark:text-white/70 leading-relaxed mb-5 line-clamp-4">
                  {p.description}
                </p>

                <div className="space-y-1.5 font-body text-xs font-semibold text-deep-brown dark:text-white/90 border-t border-deep-brown/10 dark:border-white/10 pt-4">
                  <div className="flex justify-between">
                    <span className="opacity-60">Duration:</span>
                    <span>{p.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-60">Type:</span>
                    <span>{p.type}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="opacity-60">Price:</span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <span className="line-through text-deep-brown/40 dark:text-white/40 text-[10px]">
                        {p.originalPrice}
                      </span>
                      <span className="text-accent-red dark:text-soft-gold font-bold">
                        {p.price}
                      </span>
                      <span className="text-[9px] bg-accent-red/10 border border-accent-red/20 dark:bg-white/10 dark:border-white/20 px-1.5 py-0.5 rounded text-accent-red dark:text-soft-gold font-black">
                        {p.discount}
                      </span>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-60">Travel:</span>
                    <span>{p.travel}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 font-nav text-xs font-black uppercase tracking-wider border-t border-deep-brown/10 dark:border-white/10 pt-4">
                <Link
                  href={p.link}
                  className="w-full py-3 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2 shadow-md font-black tracking-widest text-center cursor-pointer group/link bg-[#E44426] hover:bg-[#B8321B] text-white"
                  style={{ backgroundColor: "#E44426", color: "#FFFFFF" }}
                >
                  <span className="text-white">Book Consultation</span>
                  <span className="text-xs text-white group-hover/link:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>

                {p.timeline.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedPath(p)}
                    className="w-full py-3 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md font-black tracking-widest text-center bg-[#3F2F27] hover:bg-[#251B17] text-white dark:bg-[#D4AF37] dark:hover:bg-[#B89628] dark:text-[#1C1614]"
                  >
                    <span>Read More</span>
                    <span className="text-xs">✦</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Light/Dark Theme Responsive Modal Popup for Session Structure */}
      {selectedPath && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="path-modal-title"
          onClick={() => setSelectedPath(null)}
        >
          <div
            className="bg-[#F8F4EE] dark:bg-gradient-to-b dark:from-[#251D19] dark:via-[#1E1714] dark:to-[#15100E] border border-deep-brown/15 dark:border-[#D4AF37]/30 rounded-3xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-[0_25px_80px_rgba(0,0,0,0.4)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.9)] relative text-deep-brown dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#E44426] via-[#D4AF37] to-[#E44426] sticky top-0 z-20" />

            <div className="sticky top-1.5 bg-[#F8F4EE]/95 dark:bg-[#1E1714]/95 backdrop-blur-md border-b border-deep-brown/10 dark:border-white/10 p-6 md:p-8 flex justify-between items-start z-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-0.5 bg-accent-red/10 border border-accent-red/20 text-accent-red dark:bg-[#D4AF37]/15 dark:border-[#D4AF37]/30 dark:text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.25em] rounded-full">
                    Sacred Session
                  </span>
                  <span className="px-2.5 py-0.5 bg-accent-red/10 border border-accent-red/20 text-accent-red dark:bg-[#E44426]/20 dark:border-[#E44426]/40 dark:text-[#F07460] text-[10px] font-black uppercase tracking-wider rounded-full">
                    {selectedPath.duration}
                  </span>
                </div>
                <h3
                  id="path-modal-title"
                  className="font-title text-2xl sm:text-3xl md:text-4xl font-bold text-deep-brown dark:text-[#F8F5F2] tracking-wide"
                >
                  {selectedPath.journeyTitle}
                </h3>
                {selectedPath.journeySubtitle && (
                  <p className="font-body text-deep-brown/70 dark:text-white/70 text-xs sm:text-sm mt-2 leading-relaxed max-w-xl">
                    {selectedPath.journeySubtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPath(null)}
                className="w-10 h-10 rounded-full bg-deep-brown/5 hover:bg-accent-red hover:text-white text-deep-brown/70 border border-deep-brown/10 dark:bg-white/5 dark:hover:bg-[#E44426] dark:hover:text-white dark:text-white/70 dark:border-white/10 transition-colors flex items-center justify-center cursor-pointer shrink-0 ml-4"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-4">
              {selectedPath.timeline.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-white/[0.03] hover:bg-cream dark:hover:bg-white/[0.06] border border-deep-brown/10 dark:border-white/10 hover:border-accent-red/40 dark:hover:border-[#D4AF37]/40 p-5 rounded-2xl transition-colors duration-200 shadow-xs"
                >
                  <div className="flex items-center gap-3 mb-3 pb-2.5 border-b border-deep-brown/10 dark:border-white/10">
                    <span className="px-3 py-1 bg-accent-red/15 dark:bg-[#D4AF37]/20 border border-accent-red/30 dark:border-[#D4AF37]/40 text-black dark:text-white font-black text-xs sm:text-sm rounded-xl tracking-wider uppercase font-nav shrink-0 shadow-xs">
                      {step.min}
                    </span>
                    <h4 className="font-title text-base sm:text-lg md:text-xl font-bold text-deep-brown dark:text-[#F8F5F2]">
                      {step.title}
                    </h4>
                  </div>
                  {step.image ? (
                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      <div className="relative w-full sm:w-32 aspect-[4/5] sm:aspect-[3/4] rounded-xl overflow-hidden shrink-0 border border-deep-brown/10 dark:border-white/10 shadow-sm">
                        <Image
                          src={step.image}
                          alt={step.title}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 640px) 100vw, 128px"
                        />
                      </div>
                      <p className="font-body text-xs sm:text-sm text-deep-brown/80 dark:text-white/80 leading-relaxed font-normal flex-1">
                        {step.desc}
                      </p>
                    </div>
                  ) : (
                    <p className="font-body text-xs sm:text-sm text-deep-brown/80 dark:text-white/80 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  )}
                </div>
              ))}

              {selectedPath.quote && (
                <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-cream dark:bg-gradient-to-r dark:from-[#D4AF37]/10 dark:via-white/[0.04] dark:to-[#D4AF37]/10 border border-accent-red/20 dark:border-[#D4AF37]/30 text-center relative overflow-hidden">
                  <div className="text-accent-red dark:text-[#D4AF37] text-3xl font-serif leading-none mb-1 opacity-50">
                    “
                  </div>
                  <p className="font-body italic text-deep-brown/90 dark:text-white/90 text-xs sm:text-sm md:text-base font-medium px-2 leading-relaxed">
                    {selectedPath.quote}
                  </p>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-[#EFEAE2]/95 dark:bg-[#171210]/95 backdrop-blur-md p-4 sm:p-6 border-t border-deep-brown/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 z-10 rounded-b-3xl">
              <div className="text-xs text-deep-brown/70 dark:text-white/60 flex items-center gap-3">
                <span>
                  Investment:{" "}
                  <strong className="text-accent-red dark:text-soft-gold text-sm font-bold">
                    {selectedPath.price}
                  </strong>
                </span>
                <span className="opacity-40">•</span>
                <span>
                  Duration:{" "}
                  <strong className="text-deep-brown dark:text-white text-xs font-semibold">
                    {selectedPath.duration}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedPath(null)}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-deep-brown/20 text-deep-brown hover:bg-deep-brown/5 dark:border-white/20 dark:text-white/80 dark:hover:text-white dark:hover:bg-white/10 text-xs font-bold transition-colors cursor-pointer text-center"
                >
                  Close
                </button>
                <Link
                  href={selectedPath.link}
                  onClick={() => setSelectedPath(null)}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-white hover:bg-[#B8321B] text-xs font-black uppercase tracking-wider shadow-md hover:shadow-lg transition-colors text-center flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: "#E44426", color: "#FFFFFF" }}
                >
                  <span>Book Consultation</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
